import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { store } from '../src/state/store'
import type { UserCustomization } from '../src/types'

// The default theme is Cyberpunk with the Chrome Violet palette. Explicitly
// pinned choices are restored from storage; legacy unpinned dark/light values
// migrate to the default rather than following the OS appearance.

let savedCustomization: string | null

function stubBrowser(stored: string | null = null) {
  savedCustomization = stored
  vi.stubGlobal('navigator', { languages: ['en-US'], language: 'en-US' })
  vi.stubGlobal('localStorage', {
    getItem: () => savedCustomization,
    setItem: (_key: string, value: string) => {
      savedCustomization = value
    },
    removeItem: () => {
      savedCustomization = null
    },
  })
}

// A dark OS preference must not affect the fixed default theme.
let schemeDark = false
function stubMatchMedia() {
  vi.stubGlobal('window', {
    matchMedia: () => ({
      get matches() {
        return schemeDark
      },
    }),
  })
}

// the minimal document surface applyThemeAndCustomization touches
function stubDocument() {
  const element = () => ({
    classList: { add: () => {}, remove: () => {} },
    setAttribute: () => {},
    removeAttribute: () => {},
    style: { setProperty: () => {}, removeProperty: () => {} },
  })
  vi.stubGlobal('document', { documentElement: element(), body: null })
}

const customization = (): UserCustomization => ({
  theme: 'light',
  density: 'comfortable',
  accentColor: 'indigo',
  backgroundPreset: 'default',
  customBgColor: '#0c101d',
  themeOverrides: {},
  language: 'en',
})

const chromeViolet = {
  bgCanvas: '#070614',
  bgSurface: '#100d26',
  bgSubtle: '#171336',
  textPrimary: '#f3f1ff',
  textSecondary: '#c0b8ff',
  textMuted: '#7e75c9',
  accentPrimary: '#a855f7',
  borderSubtle: '#2b2263',
}

beforeEach(() => {
  store.customization = customization()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('loadFromStorage theme detection', () => {
  it('uses Cyberpunk with Chrome Violet on a first run, even for a dark OS', () => {
    stubBrowser()
    stubMatchMedia()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('cyberpunk')
    expect(store.customization.themePinned).toBeUndefined()
    expect(store.getEffectiveBaseColors()).toEqual(chromeViolet)
  })

  it('does not need matchMedia to choose the default', () => {
    stubBrowser()
    store.loadFromStorage()
    expect(store.customization.theme).toBe('cyberpunk')
    expect(store.getEffectiveBaseColors()).toEqual(chromeViolet)
  })

  it('keeps a pinned light theme against the OS appearance', () => {
    stubBrowser(
      JSON.stringify({ ...customization(), theme: 'light', themePinned: true })
    )
    stubMatchMedia()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')
  })

  it.each(['dark', 'light'] as const)('migrates legacy unpinned %s to the default', (theme) => {
    stubBrowser(JSON.stringify({ ...customization(), theme }))
    stubMatchMedia()
    schemeDark = theme === 'dark'
    store.loadFromStorage()
    expect(store.customization.theme).toBe('cyberpunk')
    expect(store.customization.themePinned).toBeUndefined()
    expect(store.getEffectiveBaseColors()).toEqual(chromeViolet)
  })

  it('keeps a pinned dark theme', () => {
    stubBrowser(JSON.stringify({ ...customization(), theme: 'dark', themePinned: true }))
    stubMatchMedia()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('dark')
  })

  it('pins other exotic themes stored before the pin flag existed', () => {
    stubBrowser(JSON.stringify({ ...customization(), theme: 'matrix' }))
    stubMatchMedia()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('matrix')
    expect(store.customization.themePinned).toBe(true)
  })

  it('keeps an unpinned Cyberpunk value as the default theme', () => {
    stubBrowser(JSON.stringify({ ...customization(), theme: 'cyberpunk' }))
    store.loadFromStorage()
    expect(store.customization.theme).toBe('cyberpunk')
    expect(store.customization.themePinned).toBeUndefined()
  })

  it('notifies subscribers so components built before the load catch up', () => {
    stubBrowser(JSON.stringify({ ...customization(), language: 'ru', languagePinned: true }))
    const seen: string[] = []
    const unsubscribe = store.subscribe(() => seen.push(store.customization.language))
    store.loadFromStorage()
    unsubscribe()
    expect(store.customization.language).toBe('ru')
    expect(seen).toContain('ru')
  })
})

describe('setTheme', () => {
  it('pins the chosen theme and persists it', () => {
    stubBrowser()
    stubDocument()
    store.loadFromStorage()
    expect(store.customization.theme).toBe('cyberpunk')

    store.setTheme('dark')

    expect(store.customization.theme).toBe('dark')
    expect(store.customization.themePinned).toBe(true)
    const persisted = JSON.parse(savedCustomization ?? '{}')
    expect(persisted.theme).toBe('dark')
    expect(persisted.themePinned).toBe(true)
  })
})

describe('setCustomBackgroundColor', () => {
  it('pins the theme when a custom color dictates dark or light', () => {
    stubBrowser(JSON.stringify({ ...customization(), theme: 'light', themePinned: true }))
    stubDocument()
    store.loadFromStorage()

    store.setCustomBackgroundColor('#101418') // a dark custom color

    expect(store.customization.theme).toBe('dark')
    expect(store.customization.themePinned).toBe(true)
  })
})

describe('resetCustomization', () => {
  it('restores Cyberpunk with Chrome Violet instead of following the OS', () => {
    stubBrowser()
    stubDocument()
    store.loadFromStorage()
    store.setTheme('light')

    store.resetCustomization()

    expect(store.customization.themePinned).toBeUndefined()
    expect(store.customization.theme).toBe('cyberpunk')
    expect(store.getEffectiveBaseColors()).toEqual(chromeViolet)
  })
})
