import { describe, expect, it } from 'vitest';
import {
  collectBookBoundTabIds,
  collectTabsToClose,
  pinDocTab,
  replaceActiveDocTab,
  reorderDocTabs,
  upsertActiveDocTab,
  type OpenDocTab,
} from '../src/domain/open-tabs';

describe('collectBookBoundTabIds', () => {
  const noExternal = () => false;

  it('collects book-relative tabs and skips library, absolute and draft paths', () => {
    // mirrors the shell-side predicate: absolute, draft and browser-local paths
    // are external; library documents are recognised by their virtual lib: path
    const shellExternal = (p: string) =>
      p.startsWith('/') ||
      /^[A-Za-z]:[\\/]/.test(p) ||
      /^(local-file|drop|draft):/i.test(p);
    const tabs: OpenDocTab[] = [
      { id: 'chapter_01.md', label: 'Ch 1', path: 'chapter_01.md' },
      { id: 'lib:abc::notes.md', label: 'Notes', path: 'lib:abc::notes.md' },
      { id: '/abs/file.md', label: 'File', path: '/abs/file.md' },
      { id: 'draft:untitled.md', label: 'Draft', path: 'draft:untitled.md' },
      { id: 'appendix_B.md', label: 'App B', path: 'appendix_B.md' },
    ];
    expect(collectBookBoundTabIds(tabs, shellExternal)).toEqual([
      'chapter_01.md',
      'appendix_B.md',
    ]);
  });

  it('honours the shell-side external predicate (opened files, browser store)', () => {
    const tabs: OpenDocTab[] = [{ id: 'rel.md', label: 'Rel', path: 'rel.md' }];
    expect(collectBookBoundTabIds(tabs, noExternal)).toEqual(['rel.md']);
    expect(collectBookBoundTabIds(tabs, () => true)).toEqual([]);
  });

  it('ignores tabs without a path', () => {
    expect(collectBookBoundTabIds([{ id: 'x', path: '' }], noExternal)).toEqual([]);
  });
});

describe('open-tabs preview tab behavior', () => {
  it('opens a new normal document as a preview tab', () => {
    const tabs = upsertActiveDocTab(
      [],
      { id: 'a.md', label: 'A', path: 'a.md', kind: 'file', dirty: false },
      '',
    );
    expect(tabs).toHaveLength(1);
    expect(tabs[0].preview).toBe(true);
  });

  it('replaces the active unmodified preview tab in place when opening another doc', () => {
    const initial: OpenDocTab[] = [
      { id: 'pinned.md', label: 'Pinned', path: 'pinned.md', preview: false },
      { id: 'a.md', label: 'A', path: 'a.md', preview: true },
      { id: 'other.md', label: 'Other', path: 'other.md', preview: false },
    ];
    const next = upsertActiveDocTab(
      initial,
      { id: 'b.md', label: 'B', path: 'b.md', kind: 'chapter', dirty: false },
      'a.md',
    );
    expect(next.map((t) => t.id)).toEqual(['pinned.md', 'b.md', 'other.md']);
    expect(next[1].preview).toBe(true);
  });

  it('does not replace a background preview tab when another tab is active', () => {
    const initial: OpenDocTab[] = [
      { id: 'a.md', label: 'A', path: 'a.md', preview: true },
      { id: 'pinned.md', label: 'Pinned', path: 'pinned.md', preview: false },
    ];
    const next = upsertActiveDocTab(
      initial,
      { id: 'b.md', label: 'B', path: 'b.md', kind: 'file', dirty: false },
      'pinned.md',
    );
    expect(next.map((t) => t.id)).toEqual(['a.md', 'pinned.md', 'b.md']);
    expect(next[0].preview).toBe(true);
    expect(next[2].preview).toBe(true);
  });

  it('does not replace a pinned or dirty tab and opens drafts as pinned', () => {
    const dirtyPrev: OpenDocTab[] = [
      { id: 'a.md', label: 'A', path: 'a.md', preview: true, dirty: true },
    ];
    const afterB = upsertActiveDocTab(
      dirtyPrev,
      { id: 'b.md', label: 'B', path: 'b.md', dirty: false },
      'a.md',
    );
    expect(afterB.map((t) => t.id)).toEqual(['a.md', 'b.md']);

    const previewPrev: OpenDocTab[] = [
      { id: 'b.md', label: 'B', path: 'b.md', preview: true },
    ];
    const afterDraft = upsertActiveDocTab(
      previewPrev,
      { id: 'draft:1', label: 'Untitled', path: 'draft:1', dirty: false, draft: true },
      'b.md',
    );
    expect(afterDraft.map((t) => t.id)).toEqual(['b.md', 'draft:1']);
    expect(afterDraft[1].preview).toBe(false);
  });

  it('pins an existing preview tab when marked dirty or pinned explicitly', () => {
    const initial: OpenDocTab[] = [
      { id: 'a.md', label: 'A', path: 'a.md', preview: true },
    ];
    const dirtyUpdated = upsertActiveDocTab(
      initial,
      { id: 'a.md', label: 'A', path: 'a.md', dirty: true },
      'a.md',
    );
    expect(dirtyUpdated[0].preview).toBe(false);
    expect(dirtyUpdated[0].dirty).toBe(true);

    const pinned = pinDocTab(initial, 'a.md');
    expect(pinned[0].preview).toBe(false);
    expect(pinDocTab(pinned, 'a.md')).toBe(pinned);
  });

  it('keeps preview state when re-selecting an existing unmodified preview tab', () => {
    const initial: OpenDocTab[] = [
      { id: 'a.md', label: 'A', path: 'a.md', preview: true },
      { id: 'b.md', label: 'B', path: 'b.md', preview: false },
    ];
    const next = upsertActiveDocTab(
      initial,
      { id: 'a.md', label: 'A', path: 'a.md', dirty: false },
      'b.md',
    );
    expect(next).toBe(initial);
    expect(next[0].preview).toBe(true);
  });

  it('replaces the old active tab on Save As, including a dirty one', () => {
    const initial: OpenDocTab[] = [
      { id: 'other.md', label: 'Other', path: 'other.md', preview: false },
      { id: 'old.md', label: 'Old', path: 'old.md', preview: false, dirty: true },
    ];
    const next = replaceActiveDocTab(
      initial,
      'old.md',
      { id: 'copy.md', label: 'Copy', path: 'copy.md', kind: 'file', dirty: false },
    );
    expect(next.map((t) => t.id)).toEqual(['other.md', 'copy.md']);
    expect(next[1]).toMatchObject({ label: 'Copy', path: 'copy.md', dirty: false });
  });

  it('updates an already open destination without duplicating it', () => {
    const initial: OpenDocTab[] = [
      { id: 'old.md', label: 'Old', path: 'old.md', dirty: true },
      { id: 'copy.md', label: 'Copy', path: 'copy.md', dirty: true },
    ];
    const next = replaceActiveDocTab(
      initial,
      'old.md',
      { id: 'copy.md', label: 'Copy', path: 'copy.md', kind: 'file', dirty: false },
    );
    expect(next.map((t) => t.id)).toEqual(['copy.md']);
    expect(next[0].dirty).toBe(false);
  });

  it('reorders tabs before or after target and returns same array when unchanged', () => {
    const initial: OpenDocTab[] = [
      { id: 'a.md', label: 'A', path: 'a.md' },
      { id: 'b.md', label: 'B', path: 'b.md' },
      { id: 'c.md', label: 'C', path: 'c.md' },
    ];

    expect(reorderDocTabs(initial, 'a.md', 'c.md', 'after').map((t) => t.id)).toEqual([
      'b.md',
      'c.md',
      'a.md',
    ]);
    expect(reorderDocTabs(initial, 'c.md', 'a.md', 'before').map((t) => t.id)).toEqual([
      'c.md',
      'a.md',
      'b.md',
    ]);
    expect(reorderDocTabs(initial, 'a.md', 'b.md', 'before')).toBe(initial);
    expect(reorderDocTabs(initial, 'b.md', 'b.md', 'after')).toBe(initial);
    expect(reorderDocTabs(initial, 'missing.md', 'a.md', 'before')).toBe(initial);
  });

  it('collects tab IDs for single, others, left, right, and all scopes', () => {
    const tabs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
    expect(collectTabsToClose(tabs, 'b', 'single')).toEqual(['b']);
    expect(collectTabsToClose(tabs, 'b', 'others')).toEqual(['a', 'c', 'd']);
    expect(collectTabsToClose(tabs, 'b', 'left')).toEqual(['a']);
    expect(collectTabsToClose(tabs, 'b', 'right')).toEqual(['c', 'd']);
    expect(collectTabsToClose(tabs, 'b', 'all')).toEqual(['a', 'b', 'c', 'd']);
    expect(collectTabsToClose(tabs, 'x', 'left')).toEqual([]);
  });
});

describe('chapter tab mode (single tab vs new tab per chapter)', () => {
  const chapter = (id: string, over: Partial<OpenDocTab> = {}): OpenDocTab => ({
    id,
    label: id,
    path: id,
    kind: 'chapter',
    preview: false,
    ...over,
  });
  const nextChapter = { id: 'b.md', label: 'b.md', path: 'b.md', kind: 'chapter', dirty: false };

  it('appends a tab for every chapter in new-tab mode, even over a pinned one', () => {
    const tabs = [chapter('a.md')];
    const next = upsertActiveDocTab(tabs, nextChapter, 'a.md', { openChapterInNewTab: true });
    expect(next.map((t) => t.id)).toEqual(['a.md', 'b.md']);
  });

  it('reuses the single chapter tab by default, including a pinned one', () => {
    const tabs = [chapter('a.md')];
    const next = upsertActiveDocTab(tabs, nextChapter, 'a.md');
    expect(next.map((t) => t.id)).toEqual(['b.md']);
    expect(next[0]).toMatchObject({ id: 'b.md', kind: 'chapter' });
  });

  it('never replaces a chapter tab with unsaved edits in either mode', () => {
    const dirtyTab = chapter('a.md', { dirty: true });
    for (const options of [undefined, { openChapterInNewTab: true }]) {
      const next = upsertActiveDocTab([dirtyTab], nextChapter, 'a.md', options);
      expect(next.map((t) => t.id)).toEqual(['a.md', 'b.md']);
      expect(next[0].dirty).toBe(true);
    }
  });

  it('does not duplicate an already open chapter in new-tab mode', () => {
    const tabs = [chapter('a.md'), chapter('b.md')];
    const next = upsertActiveDocTab(tabs, nextChapter, 'a.md', { openChapterInNewTab: true });
    expect(next).toBe(tabs);
  });
});
