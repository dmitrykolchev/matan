import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildRefBacklinks, type BookFileContent } from '../src/domain/book-tools';
import { LintController } from '../src/components/viewer/controllers/lint-controller';
import { GitController } from '../src/components/viewer/controllers/git-controller';
import { emptyGitStatus } from '../src/domain/library-git';

vi.mock('../src/domain/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/domain/api')>();
  return {
    ...actual,
    listBookMarkdown: vi.fn(async () => ['chapter_01.md']),
    readBookFile: vi.fn(async (_root: string, file: string) => ({
      ok: true,
      content: `# Chapter\n\nSome text for ${file}`,
    })),
    fetchLibraryGitStatus: vi.fn(async () => ({
      ...emptyGitStatus(true),
      branch: 'main',
      dirtyCount: 1,
      hasChanges: true,
      files: [{ path: 'a.md', xy: '.M', status: 'modified' as const, staged: false, unstaged: true }],
    })),
    fetchLibraryGitDiff: vi.fn(async (_id: string, relPath: string) => ({
      ok: true,
      path: relPath,
      original: 'old',
      modified: 'new',
      isBinary: false,
      truncated: false,
    })),
    commitLibraryGit: vi.fn(async () => ({
      ok: true,
      commitHash: 'abc1234',
      status: emptyGitStatus(true),
    })),
  };
});

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('buildRefBacklinks', () => {
  it('finds RU/EN prose references, tracks headingSlug, skips own definition and code', () => {
    const files: BookFileContent[] = [
      {
        file: 'chapter_01.md',
        label: 'Глава 1',
        content: [
          '# Введение',
          '',
          '**Теорема 1.2 (Кантор).** Множество не равномощно своему булеану.',
          '',
          'Как видно из теоремы 1.2, мощность строго растёт.',
          '',
          '```md',
          'Внутри кода: теорема 1.2 не должна попасть в результат.',
          '```',
          '',
          'В инлайн-коде `теорема 1.2` тоже игнорируется.',
        ].join('\n'),
      },
      {
        file: 'chapter_02.md',
        label: 'Chapter 2',
        content: [
          '## Применения',
          '',
          'We reuse Theorem 1.2 to prove the next lemma.',
          'См. также теор. 1.2 в приложении.',
        ].join('\n'),
      },
    ];

    const backlinks = buildRefBacklinks(files, 'thm:1.2', { file: 'chapter_01.md', line: 3 });
    expect(backlinks).toHaveLength(3);
    expect(backlinks[0]).toMatchObject({
      file: 'chapter_01.md',
      chapterLabel: 'Глава 1',
      line: 5,
      headingSlug: 'введение',
    });
    expect(backlinks[1]).toMatchObject({
      file: 'chapter_02.md',
      chapterLabel: 'Chapter 2',
      line: 3,
      headingSlug: 'применения',
    });
    expect(backlinks[2]).toMatchObject({
      file: 'chapter_02.md',
      line: 4,
    });
  });

  it('respects maxResults cap and empty inputs', () => {
    expect(buildRefBacklinks([], 'thm:1.2')).toEqual([]);
    const files: BookFileContent[] = [
      {
        file: 'c.md',
        label: 'C',
        content: Array.from({ length: 10 }, (_, i) => `Ссылка ${i}: теорема 1.1.`).join('\n'),
      },
    ];
    expect(buildRefBacklinks(files, 'thm:1.1', null, 3)).toHaveLength(3);
  });
});

describe('LintController', () => {
  it('scans book markdown files and updates scope label and issues', async () => {
    let scanning = false;
    let scopeLabel = '';
    let issuesCount = -1;
    const ctrl = new LintController({
      isScanning: () => scanning,
      setScanning: (v) => { scanning = v; },
      setIssues: (items) => { issuesCount = items.length; },
      setScopeLabel: (label) => { scopeLabel = label; },
      getRootPath: () => '/book',
      getBookTitle: () => 'Analysis',
      getActiveDoc: () => ({ file: 'chapter_01.md', label: 'Ch 1', external: false }),
      getActiveDocContent: () => '',
    });

    await ctrl.run();
    expect(scanning).toBe(false);
    expect(scopeLabel).toBe('Analysis (1 ф.)');
    expect(issuesCount).toBe(0);
  });
});

describe('GitController', () => {
  it('opens modal, loads status + first diff, commits, and cancels timers on dispose', async () => {
    vi.useFakeTimers();
    let status = null as ReturnType<typeof emptyGitStatus> | null;
    let modalOpen = false;
    let selectedFile = '';
    let diff: unknown = null;
    let busy: '' | 'commit' | 'pull' | 'push' | 'refresh' | 'init' = '';
    let notice = { text: '', kind: '' };

    const ctrl = new GitController({
      isWebLibrary: () => false,
      getCurrentLang: () => 'en',
      getActiveLibraryId: () => 'lib-1',
      getStatus: () => status,
      setStatus: (s) => { status = s; },
      setLoading: () => {},
      isModalOpen: () => modalOpen,
      setModalOpen: (v) => { modalOpen = v; },
      getSelectedFile: () => selectedFile,
      setSelectedFile: (f) => { selectedFile = f; },
      getDiff: () => diff as never,
      setDiff: (d) => { diff = d; },
      setDiffLoading: () => {},
      getBusyAction: () => busy,
      setBusyAction: (a) => { busy = a; },
      setNotice: (text, kind) => { notice = { text, kind }; },
      refreshLibrary: async () => {},
    });

    await ctrl.openModal();
    expect(modalOpen).toBe(true);
    expect(selectedFile).toBe('a.md');
    expect(diff).toMatchObject({ ok: true, path: 'a.md' });

    await ctrl.commit({ message: 'Update a.md', paths: ['a.md'] });
    expect(notice.kind).toBe('ok');
    expect(notice.text).toContain('abc1234');
    expect(selectedFile).toBe('');
    expect(diff).toBeNull();
    expect(busy).toBe('');

    ctrl.scheduleRefresh('lib-1', 500);
    ctrl.dispose();
    await vi.advanceTimersByTimeAsync(1000);
  });
});
