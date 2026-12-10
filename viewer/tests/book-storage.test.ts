import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  completedKey,
  collapsedChaptersKey,
  collapsedPartsKey,
  externalScrollKey,
  lastFileKey,
  migrateBookKeyStorage,
  migrateLegacyBookKeys,
  readCompletedSet,
  readLastOpenedMap,
  recordBookOpened,
  scrollKey,
} from '../src/domain/book-storage'

// minimal in-memory localStorage for the node test environment
class MemoryStorage {
  private map = new Map<string, string>()
  get length() {
    return this.map.size
  }
  key(i: number) {
    return [...this.map.keys()][i] ?? null
  }
  getItem(k: string) {
    return this.map.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.map.set(k, String(v))
  }
  removeItem(k: string) {
    this.map.delete(k)
  }
  clear() {
    this.map.clear()
  }
}

let storage: MemoryStorage
beforeEach(() => {
  storage = new MemoryStorage()
  ;(globalThis as unknown as { localStorage: MemoryStorage }).localStorage = storage
})
afterEach(() => {
  delete (globalThis as unknown as { localStorage?: MemoryStorage }).localStorage
})

describe('key builders', () => {
  it('match the storage formats the app has always used', () => {
    expect(lastFileKey('k1')).toBe('matanviewer_lastfile:k1')
    expect(scrollKey('k1', 'chapter_01.md')).toBe('matanviewer_scroll:k1:chapter_01.md')
    expect(externalScrollKey('x.md')).toBe('matanviewer_scroll:ext:x.md')
    expect(collapsedPartsKey('k1')).toBe('matanviewer_parts:k1')
    expect(collapsedChaptersKey('k1')).toBe('matanviewer_chapters:k1')
    expect(completedKey('k1')).toBe('matanviewer_completed:k1')
  })
})

describe('recently opened map', () => {
  it('records and reads timestamps', () => {
    recordBookOpened('book-a')
    recordBookOpened('book-b')
    const map = readLastOpenedMap()
    expect(Object.keys(map).sort()).toEqual(['book-a', 'book-b'])
    expect(map['book-a']).toBeGreaterThan(0)
  })
  it('ignores a corrupt or empty store', () => {
    storage.setItem('matanviewer_lastopened_v1', 'not json')
    expect(readLastOpenedMap()).toEqual({})
    storage.setItem('matanviewer_lastopened_v1', '{"a": "text", "b": 5}')
    expect(readLastOpenedMap()).toEqual({ b: 5 })
  })
  it('does not record an empty book key', () => {
    recordBookOpened('')
    expect(readLastOpenedMap()).toEqual({})
  })
})

describe('readCompletedSet', () => {
  it('reads the stable key first', () => {
    storage.setItem(completedKey('stable'), JSON.stringify(['chapter_01.md', 42]))
    expect([...readCompletedSet('stable', '/path')]).toEqual(['chapter_01.md'])
  })
  it('falls back to the legacy path-keyed entry', () => {
    storage.setItem(completedKey('/legacy/path'), JSON.stringify(['chapter_02.md']))
    expect([...readCompletedSet('stable', '/legacy/path')]).toEqual(['chapter_02.md'])
  })
  it('returns an empty set for corrupt data', () => {
    storage.setItem(completedKey('stable'), '{broken')
    expect(readCompletedSet('stable', '/path').size).toBe(0)
  })
})

describe('migrateBookKeyStorage', () => {
  it('moves exact and prefixed entries to the new key', () => {
    storage.setItem(lastFileKey('old'), 'chapter_03.md')
    storage.setItem(completedKey('old'), JSON.stringify(['chapter_01.md']))
    storage.setItem(collapsedPartsKey('old'), JSON.stringify(['p1']))
    storage.setItem(collapsedChaptersKey('old'), JSON.stringify(['c1']))
    storage.setItem('matanviewer_bookmarks:old', JSON.stringify([{ id: 'b1' }]))
    storage.setItem('matanviewer_scroll:old:chapter_01.md', '320')
    storage.setItem('matanviewer_annotations:old:chapter_01.md', JSON.stringify([{ id: 'a1' }]))
    storage.setItem('matanviewer_lastopened_v1', JSON.stringify({ old: 111 }))

    migrateBookKeyStorage('old', 'new')

    expect(storage.getItem(lastFileKey('new'))).toBe('chapter_03.md')
    expect(storage.getItem(lastFileKey('old'))).toBeNull()
    expect(storage.getItem(completedKey('new'))).toBe(JSON.stringify(['chapter_01.md']))
    expect(storage.getItem(collapsedPartsKey('new'))).toBe(JSON.stringify(['p1']))
    expect(storage.getItem(collapsedChaptersKey('new'))).toBe(JSON.stringify(['c1']))
    expect(storage.getItem('matanviewer_bookmarks:new')).toBe(JSON.stringify([{ id: 'b1' }]))
    expect(storage.getItem('matanviewer_scroll:new:chapter_01.md')).toBe('320')
    expect(storage.getItem('matanviewer_scroll:old:chapter_01.md')).toBeNull()
    expect(storage.getItem('matanviewer_annotations:new:chapter_01.md')).toBe(JSON.stringify([{ id: 'a1' }]))
    expect(readLastOpenedMap()).toEqual({ new: 111 })
  })
  it('never overwrites an entry the new key already has', () => {
    storage.setItem(lastFileKey('old'), 'from-old.md')
    storage.setItem(lastFileKey('new'), 'from-new.md')
    migrateBookKeyStorage('old', 'new')
    expect(storage.getItem(lastFileKey('new'))).toBe('from-new.md')
    expect(storage.getItem(lastFileKey('old'))).toBe('from-old.md') // source stays when target exists
  })
  it('is a no-op for equal or empty keys', () => {
    storage.setItem(lastFileKey('same'), 'x')
    migrateBookKeyStorage('same', 'same')
    migrateBookKeyStorage('', 'new')
    expect(storage.getItem(lastFileKey('same'))).toBe('x')
  })
})

describe('migrateLegacyBookKeys', () => {
  const ids = {
    rootPath: '/legacy/path',
    bookKey: 'stable',
    lastKey: lastFileKey('stable'),
    completedKey: completedKey('stable'),
    collapsedPartsKey: collapsedPartsKey('stable'),
  }
  it('copies the legacy path-keyed entries forward', () => {
    storage.setItem(`matanviewer_lastfile:${ids.rootPath}`, 'chapter_05.md')
    storage.setItem(`matanviewer_completed:${ids.rootPath}`, JSON.stringify(['chapter_01.md']))
    storage.setItem(`matanviewer_parts:${ids.rootPath}`, JSON.stringify(['p1']))
    storage.setItem(`matanviewer_scroll:${ids.rootPath}:chapter_02.md`, '180')

    migrateLegacyBookKeys(ids)

    expect(storage.getItem(ids.lastKey)).toBe('chapter_05.md')
    expect(storage.getItem(ids.completedKey)).toBe(JSON.stringify(['chapter_01.md']))
    expect(storage.getItem(ids.collapsedPartsKey)).toBe(JSON.stringify(['p1']))
    expect(storage.getItem(`matanviewer_scroll:stable:chapter_02.md`)).toBe('180')
    // the legacy entries are kept, not removed
    expect(storage.getItem(`matanviewer_lastfile:${ids.rootPath}`)).toBe('chapter_05.md')
  })
  it('does not overwrite entries that already exist under the stable key', () => {
    storage.setItem(`matanviewer_lastfile:${ids.rootPath}`, 'legacy.md')
    storage.setItem(ids.lastKey, 'stable.md')
    migrateLegacyBookKeys(ids)
    expect(storage.getItem(ids.lastKey)).toBe('stable.md')
  })
  it('does nothing without a root path or book key', () => {
    storage.setItem(`matanviewer_lastfile:/p`, 'x')
    migrateLegacyBookKeys({ ...ids, rootPath: '' })
    migrateLegacyBookKeys({ ...ids, bookKey: '' })
    expect(storage.getItem(lastFileKey('stable'))).toBeNull()
  })
})
