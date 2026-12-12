import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { store } from '../src/state/store'
import type { UserCustomization } from '../src/types'

// The store resolves the default theme from the OS appearance
// (prefers-color-scheme) and pins it once the user chooses one, so the tests
// stub the browser globals and restore them afterwards.

let savedCustomization: string | null

function stubBrowser(stored: string | null = null) {
  savedCustomization = stored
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

// matchMedia stub with a mutable scheme; every registered change handler is
// captured so a test can simulate an OS theme switch
let schemeDark = false
const mqHandlers: Array<() => void> = []

function stubMatchMedia() {
  vi.stubGlobal('window', {
    matchMedia: (query: string) => ({
      media: query,
      get matches() {
        return schemeDark
      },
      addEventListener: (_type: string, handler: () => void) => {
        mqHandlers.push(handler)
      },
      removeEventListener: () => {},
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

beforeEach(() => {
  store.customization = customization()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('loadFromStorage theme detection', () => {
  it('picks dark when the OS prefers dark', () => {
    stubBrowser()
    stubMatchMedia()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('dark')
  })

  it('picks light when the OS prefers light', () => {
    stubBrowser()
    stubMatchMedia()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')
  })

  it('falls back to light when matchMedia is unavailable', () => {
    stubBrowser()
    // no window stub: the node test environment has no matchMedia
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')
  })

  it('keeps a pinned theme against the OS appearance', () => {
    stubBrowser(
      JSON.stringify({ ...customization(), theme: 'light', themePinned: true })
    )
    stubMatchMedia()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')
  })

  it('re-detects a stored dark/light theme saved before the pin flag existed', () => {
    // the product defaulted to light, so an unpinned stored value is not a
    // user choice and must follow the OS
    stubBrowser(JSON.stringify({ ...customization(), theme: 'light' }))
    stubMatchMedia()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('dark')
  })

  it('pins an exotic theme stored before the pin flag existed', () => {
    // cyberpunk/matrix/barbie/high-contrast could only be reached deliberately
    stubBrowser(JSON.stringify({ ...customization(), theme: 'matrix' }))
    stubMatchMedia()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('matrix')
    expect(store.customization.themePinned).toBe(true)
  })

  it('notifies subscribers so components built before the load catch up', () => {
    // app-viewer is upgraded during module evaluation, before loadFromStorage
    // runs; without a notify its cached language stays on the default and the
    // persisted UI language never reaches the rendered interface
    stubBrowser(JSON.stringify({ ...customization(), language: 'ru', languagePinned: true }))
    stubMatchMedia()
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
    stubMatchMedia()
    stubDocument()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')

    store.setTheme('dark')

    expect(store.customization.theme).toBe('dark')
    expect(store.customization.themePinned).toBe(true)
    const persisted = JSON.parse(savedCustomization ?? '{}')
    expect(persisted.theme).toBe('dark')
    expect(persisted.themePinned).toBe(true)
  })
})

describe('watchSystemTheme', () => {
  it('follows OS appearance changes while no theme is pinned', () => {
    stubBrowser()
    stubMatchMedia()
    stubDocument()
    schemeDark = false
    store.loadFromStorage()
    store.watchSystemTheme()
    // idempotent: a second call must not register another listener
    store.watchSystemTheme()
    expect(mqHandlers).toHaveLength(1)
    expect(store.customization.theme).toBe('light')

    // the OS switches to dark: the unpinned theme follows live
    schemeDark = true
    for (const handler of mqHandlers) handler()
    expect(store.customization.theme).toBe('dark')

    // and back to light
    schemeDark = false
    for (const handler of mqHandlers) handler()
    expect(store.customization.theme).toBe('light')
  })

  it('stays put once the user pinned a theme', () => {
    stubBrowser()
    stubMatchMedia()
    stubDocument()
    schemeDark = false
    store.loadFromStorage()
    store.setTheme('dark')
    // the handler was registered by the previous test (the watcher is a
    // singleton); firing it with the OS now preferring light must not move
    // the pinned theme
    expect(mqHandlers.length).toBeGreaterThan(0)
    schemeDark = true
    for (const handler of mqHandlers) handler()
    expect(store.customization.theme).toBe('dark')
  })
})

describe('setCustomBackgroundColor', () => {
  it('pins the theme when the custom color dictates dark or light', () => {
    stubBrowser()
    stubMatchMedia()
    stubDocument()
    schemeDark = false
    store.loadFromStorage()
    expect(store.customization.theme).toBe('light')

    store.setCustomBackgroundColor('#101418') // a dark custom color

    expect(store.customization.theme).toBe('dark')
    expect(store.customization.themePinned).toBe(true)
  })
})

describe('resetCustomization', () => {
  it('returns the theme to following the system appearance', () => {
    stubBrowser()
    stubMatchMedia()
    stubDocument()
    schemeDark = true
    store.loadFromStorage()
    expect(store.customization.theme).toBe('dark')

    store.setTheme('light') // pin light while the OS is dark
    expect(store.customization.theme).toBe('light')

    store.resetCustomization()
    expect(store.customization.themePinned).toBeUndefined()
    expect(store.customization.theme).toBe('dark')
  })
})
