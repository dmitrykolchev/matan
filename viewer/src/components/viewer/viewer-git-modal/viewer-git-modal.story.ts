import { html } from 'lit';
import type { LibraryGitDiff, LibraryGitStatus } from '../../../domain/library-git';
import type { SupportedLang } from '../../../types';
import './viewer-git-modal';

export const DEMO_GIT_STATUS: LibraryGitStatus = {
  ok: true,
  isRepo: true,
  branch: 'main',
  upstream: 'origin/main',
  remoteName: 'origin',
  remoteUrl: 'https://github.com/example/analysis-book.git',
  ahead: 2,
  behind: 1,
  dirtyCount: 3,
  conflictCount: 0,
  hasChanges: true,
  files: [
    { path: 'chapter_01.md', status: 'modified', staged: false, unstaged: true, xy: '.M' },
    { path: 'notes/ideas.md', status: 'untracked', staged: false, unstaged: true, xy: '??' },
    { path: 'old_draft.md', status: 'deleted', staged: false, unstaged: true, xy: '.D' },
  ],
};

export const DEMO_GIT_DIFF: LibraryGitDiff = {
  ok: true,
  path: 'chapter_01.md',
  status: 'modified',
  original: '# Глава 1. Пределы\n\nЧисло $a$ называется пределом последовательности.',
  modified:
    '# Глава 1. Пределы\n\nЧисло $a \\in \\mathbb{R}$ называется пределом последовательности $(x_n)$.',
};

export const title = 'Viewer / Git Modal';

export function renderStory(lang: SupportedLang = 'ru', theme: 'dark' | 'light' = 'dark') {
  return html`
    <viewer-git-modal
      .open="${true}"
      .lang="${lang}"
      .theme="${theme}"
      libraryName="analysis-book"
      .status="${DEMO_GIT_STATUS}"
      selectedFile="chapter_01.md"
      .diff="${DEMO_GIT_DIFF}"
    ></viewer-git-modal>
  `;
}
