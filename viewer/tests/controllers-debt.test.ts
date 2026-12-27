// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AnnotationsController } from '../src/components/viewer/controllers/annotations-controller';
import { BookmarksController } from '../src/components/viewer/controllers/bookmarks-controller';
import {
  AiWorkflowController,
  findExcerptRange,
  type RewriteDiffState,
} from '../src/components/viewer/controllers/ai-workflow-controller';
import type { TextAnnotation } from '../src/domain/annotations';
import type { BookBookmark } from '../src/domain/bookmarks';
import type { AnnotationModalState } from '../src/components/viewer/viewer-annotation-modal';

beforeEach(() => {
  localStorage.clear();
});

describe('AnnotationsController', () => {
  it('creates, edits, deletes annotations and updates per-chapter counters', async () => {
    let docs: TextAnnotation[] = [];
    let counts: Record<string, number> = {};
    let modal: AnnotationModalState | null = null;
    const expanded: string[] = [];

    const ctrl = new AnnotationsController({
      getToc: () => ({
        title: 'Test',
        parts: [{ label: 'I', chapters: [{ id: 'ch1', label: 'Ch1', file: 'chapter_01.md', sections: [] }] }],
      }),
      getBookKey: () => 'book-key-1',
      getRootPath: () => '/books/demo',
      getActiveDoc: () => ({ file: 'chapter_01.md', label: 'Ch1' }),
      getDocAnnotations: () => docs,
      setDocAnnotations: (next) => { docs = next; },
      getChapterAnnCounts: () => counts,
      setChapterAnnCounts: (next) => { counts = next; },
      getModal: () => modal,
      setModal: (m) => { modal = m; },
      waitUpdate: async () => {},
      focusComposer: () => {},
      insertComposerSnippetInView: () => false,
      expandAnnotationInView: (id) => { expanded.push(id); },
      expandAllAnnotationsInView: () => {},
      collapseAllAnnotationsInView: () => {},
    });

    await ctrl.openComposer({
      targetType: 'paragraph',
      blockLine: 5,
      blockSnippet: 'Test paragraph',
    });
    expect(modal).not.toBeNull();
    ctrl.insertComposerSnippet('**', '**', 'note');
    expect(modal!.markdown).toBe('**note**');

    await ctrl.saveModal();
    expect(modal).toBeNull();
    expect(docs).toHaveLength(1);
    expect(counts['chapter_01.md']).toBe(1);
    expect(expanded).toEqual([docs[0].id]);

    ctrl.delete(docs[0].id);
    expect(docs).toHaveLength(0);
    expect(counts['chapter_01.md']).toBe(0);
  });
});

describe('BookmarksController', () => {
  it('toggles, detects, reorders, and deletes bookmarks', () => {
    let bookmarks: BookBookmark[] = [];
    const notices: string[] = [];
    let heading = { text: '1.1 Intro', slug: '1-1-intro' };

    const ctrl = new BookmarksController({
      getBookKey: () => 'book-key-1',
      getActiveDoc: () => ({ file: 'ch1.md', label: 'Ch1' }),
      getActiveHeading: () => heading,
      getScrollTop: () => 240,
      getBookmarks: () => bookmarks,
      setBookmarks: (next) => { bookmarks = next; },
      getLabels: () => ({ added: 'added', removed: 'removed' }),
      showNotice: (msg) => { notices.push(msg); },
    });

    expect(ctrl.isCurrentBookmarked()).toBe(false);
    ctrl.toggle();
    expect(ctrl.isCurrentBookmarked()).toBe(true);
    expect(bookmarks).toHaveLength(1);
    expect(notices).toEqual(['added']);

    heading = { text: '1.2 Next', slug: '1-2-next' };
    ctrl.toggle();
    expect(bookmarks).toHaveLength(2);
    const [firstId, secondId] = [bookmarks[0].id, bookmarks[1].id];

    ctrl.reorder({ fromId: secondId, toId: firstId, position: 'before' });
    expect(bookmarks[0].id).toBe(secondId);

    ctrl.delete(firstId);
    expect(bookmarks.map((b) => b.id)).toEqual([secondId]);

    heading = { text: '1.1 Intro', slug: '1-1-intro' };
    ctrl.toggle();
    expect(bookmarks).toHaveLength(0);
    expect(notices[notices.length - 1]).toBe('removed');
  });
});

describe('AiWorkflowController & findExcerptRange', () => {
  it('computes 1-based line/column rewrite target ranges', () => {
    const doc = 'line one\r\nsecond line target\r\nthird line';
    const target = findExcerptRange(doc, 'target');
    expect(target).toEqual({
      text: 'target',
      startLine: 2,
      startColumn: 13,
      endLine: 2,
      endColumn: 19,
      isParagraphFallback: false,
    });
    expect(findExcerptRange(doc, 'missing')).toBeNull();
  });

  it('handles append, fillEmpty, compareFullDoc, and accept/reject diff fallback', async () => {
    let value = '';
    let diffState: RewriteDiffState | null = null;
    const notices: string[] = [];

    const ctrl = new AiWorkflowController({
      canEditDoc: () => true,
      hasOpenDoc: () => true,
      isMissing: () => false,
      getDocLabel: () => 'Chapter 1',
      getMode: () => 'split',
      setMode: () => {},
      getCurrentLang: () => 'en',
      getEditorValue: () => value,
      applyEditorContent: (next) => { value = next; },
      getEditor: () => null,
      getSelectedExcerpt: () => '',
      getSuggestedLine: () => 1,
      getFirstScratchpadLine: () => null,
      persistAddedAnnotation: () => {},
      expandAnnotation: () => {},
      openScratchpadAndAppend: async () => {},
      refreshAiStatus: vi.fn(),
      setRewriteDiff: (state) => { diffState = state; },
      showNotice: (msg) => { notices.push(msg); },
      waitUpdate: async () => {},
      nextFrame: async () => {},
    });

    await ctrl.fillEmptyDoc({ markdown: 'First draft' });
    expect(value).toBe('First draft\n');

    await ctrl.appendToDoc({ markdown: 'More text' });
    expect(value).toBe('First draft\n\nMore text\n');

    await ctrl.compareFullDoc({ markdown: 'Revised draft' });
    expect(diffState).not.toBeNull();
    expect(diffState!.initialProposedText).toBe('Revised draft');

    await ctrl.acceptRewriteDiff({
      range: { startLine: 1, startColumn: 1, endLine: 1, endColumn: 12 },
      text: 'Updated draft',
    });
    expect(diffState).toBeNull();
    expect(value.startsWith('Updated draft')).toBe(true);
    expect(notices.length).toBe(3);

    diffState = {
      target: { text: 'x', startLine: 1, startColumn: 1, endLine: 1, endColumn: 2, isParagraphFallback: false },
      goal: 'polish',
      nonce: 2,
    };
    ctrl.rejectRewriteDiff();
    expect(diffState).toBeNull();
  });
});
