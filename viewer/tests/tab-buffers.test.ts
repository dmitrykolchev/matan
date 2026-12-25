import { describe, expect, it } from 'vitest';
import {
  clearReplacedTabBuffers,
  deleteTabBuffer,
  findFirstDirtyTabId,
  getTabBuffer,
  hasAnyDirtyTabBuffer,
  isTabFileDirty,
  listDirtyTabBuffers,
  setTabBuffer,
  type TabDocBuffer,
} from '../src/domain/tab-buffers';

describe('tab-buffers', () => {
  it('tracks multiple dirty buffers simultaneously and recomputes dirty flag', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: 'edited A',
      savedContent: 'orig A',
      dirty: false,
    });
    setTabBuffer(map, {
      file: 'b.md',
      label: 'B',
      content: 'edited B',
      savedContent: 'orig B',
      dirty: false,
    });

    expect(map.size).toBe(2);
    expect(getTabBuffer(map, 'a.md')?.dirty).toBe(true);
    expect(getTabBuffer(map, 'b.md')?.dirty).toBe(true);
    expect(listDirtyTabBuffers(map).map((b) => b.file)).toEqual(['a.md', 'b.md']);
    expect(hasAnyDirtyTabBuffer(map)).toBe(true);
  });

  it('removes clean non-draft entries while keeping clean drafts', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: 'edited',
      savedContent: 'orig',
      dirty: true,
    });
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: 'orig',
      savedContent: 'orig',
      dirty: true,
    });
    expect(getTabBuffer(map, 'a.md')).toBeUndefined();

    setTabBuffer(map, {
      file: 'draft:1',
      label: 'Draft',
      content: '',
      savedContent: '',
      dirty: false,
      draft: true,
    });
    expect(getTabBuffer(map, 'draft:1')?.dirty).toBe(false);
    expect(hasAnyDirtyTabBuffer(map)).toBe(false);
    expect(listDirtyTabBuffers(map)).toEqual([]);
  });

  it('checks active doc dirty state before background map in isTabFileDirty', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: 'edited A',
      savedContent: 'orig A',
      dirty: true,
    });
    setTabBuffer(map, {
      file: 'b.md',
      label: 'B',
      content: 'edited B',
      savedContent: 'orig B',
      dirty: true,
    });

    expect(isTabFileDirty(map, 'a.md', 'a.md', false)).toBe(false);
    expect(isTabFileDirty(map, 'c.md', 'c.md', true)).toBe(true);
    expect(isTabFileDirty(map, 'b.md', 'a.md', false)).toBe(true);
    expect(isTabFileDirty(map, 'missing.md', 'a.md', false)).toBe(false);
  });

  it('finds first dirty tab preferring active, then tab order, then map fallback', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'b.md',
      label: 'B',
      content: 'edited B',
      savedContent: 'orig B',
      dirty: true,
    });
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: 'edited A',
      savedContent: 'orig A',
      dirty: true,
    });

    const tabs = [{ id: 'a.md' }, { id: 'b.md' }, { id: 'c.md' }];
    expect(findFirstDirtyTabId(tabs, map, 'c.md', true)).toBe('c.md');
    expect(findFirstDirtyTabId(tabs, map, 'c.md', false)).toBe('a.md');
    expect(findFirstDirtyTabId([], map, null, false)).toBe('b.md');
    expect(findFirstDirtyTabId([], new Map(), null, false)).toBeNull();
  });

  it('deletes only the targeted buffer', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'a.md',
      label: 'A',
      content: '1',
      savedContent: '0',
      dirty: true,
    });
    setTabBuffer(map, {
      file: 'b.md',
      label: 'B',
      content: '2',
      savedContent: '0',
      dirty: true,
    });

    deleteTabBuffer(map, 'a.md');
    expect(getTabBuffer(map, 'a.md')).toBeUndefined();
    expect(getTabBuffer(map, 'b.md')?.content).toBe('2');
  });

  it('clears both replaced Save As buffers without touching other tabs', () => {
    const map = new Map<string, TabDocBuffer>();
    for (const file of ['old.md', 'copy.md', 'other.md']) {
      setTabBuffer(map, {
        file,
        label: file,
        content: `edited ${file}`,
        savedContent: `original ${file}`,
        dirty: true,
      });
    }

    clearReplacedTabBuffers(map, 'old.md', 'copy.md');
    expect(map.has('old.md')).toBe(false);
    expect(map.has('copy.md')).toBe(false);
    expect(getTabBuffer(map, 'other.md')?.content).toBe('edited other.md');
  });

  it('keeps the normal clean-save buffer when source and destination match', () => {
    const map = new Map<string, TabDocBuffer>();
    setTabBuffer(map, {
      file: 'same.md',
      label: 'Same',
      content: 'edited',
      savedContent: 'original',
      dirty: true,
    });

    clearReplacedTabBuffers(map, 'same.md', 'same.md');
    expect(getTabBuffer(map, 'same.md')?.content).toBe('edited');
  });
});
