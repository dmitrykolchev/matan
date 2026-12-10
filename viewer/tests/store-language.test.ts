import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isRussianPrimaryLocale, store } from '../src/state/store'
import type { UserCustomization } from '../src/types'

// The store reads localStorage and navigator at load time, so the tests stub
// the browser globals and restore them afterwards.

let savedCustomization: string | null

function stubBrowser(languages: string[], stored: string | null = null) {
  savedCustomization = stored
  vi.stubGlobal('navigator', { languages, language: languages[0] ?? '' })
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

describe('isRussianPrimaryLocale', () => {
  const cases: Array<[string[], boolean]> = [
    [['ru-RU'], true],
    [['ru'], true],
    [['RU'], true],
    [['ru-UA'], true],
    [['en-US'], false],
    [['uk-UA', 'ru-RU'], false], // a secondary Russian locale does not count
    [['rus'], false],
    [[], false],
  ]
  it.each(cases)('isRussianPrimaryLocale(%j) is %s', (langs, expected) => {
    expect(isRussianPrimaryLocale(langs)).toBe(expected)
  })
})

describe('loadFromStorage language detection', () => {
  it('picks Russian on a first run with a Russian OS locale', () => {
    stubBrowser(['ru-RU'])
    store.loadFromStorage()
    expect(store.customization.language).toBe('ru')
  })

  it('picks English on a first run with any other OS locale', () => {
    stubBrowser(['en-US'])
    store.loadFromStorage()
    expect(store.customization.language).toBe('en')
  })

  it('picks English when no locale information is available', () => {
    vi.stubGlobal('navigator', undefined)
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} })
    store.loadFromStorage()
    expect(store.customization.language).toBe('en')
  })

  it('re-detects an installation saved before the language was pinned', () => {
    // installs from before the pin flag stored "language": "ru" as the product
    // default rather than a user choice, so a non-Russian OS must switch them
    stubBrowser(['en-US'], JSON.stringify({ ...customization(), language: 'ru' }))
    store.loadFromStorage()
    expect(store.customization.language).toBe('en')
  })

  it('keeps a pinned language against the OS locale', () => {
    stubBrowser(
      ['ru-RU'],
      JSON.stringify({ ...customization(), language: 'en', languagePinned: true })
    )
    store.loadFromStorage()
    expect(store.customization.language).toBe('en')
  })
})

describe('setLanguage', () => {
  it('pins the choice and persists it', () => {
    stubBrowser(['en-US'])
    stubDocument()
    store.loadFromStorage()
    expect(store.customization.language).toBe('en')

    store.setLanguage('ru')

    expect(store.customization.language).toBe('ru')
    expect(store.customization.languagePinned).toBe(true)
    const persisted = JSON.parse(savedCustomization ?? '{}')
    expect(persisted.language).toBe('ru')
    expect(persisted.languagePinned).toBe(true)
  })
})
