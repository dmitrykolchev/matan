import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  buildGitStatusMaps,
  detectDiffLanguage,
  gitStatusBadgeMeta,
  groupGitFiles,
  isValidBranchName,
  normalizeGitCloneUrl,
  parseGitStatusPorcelainV2,
  sanitizeRemoteUrl,
} from '../src/domain/library-git';
import {
  commitLibraryGitForDir,
  getLibraryGitDiffForDir,
  getLibraryGitStatusForDir,
  normalizeCloneUrl as serverNormalizeCloneUrl,
  redactSecrets,
} from '../routes/git.js';

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe('library-git domain helpers', () => {
  it('parses git status porcelain v2 output including branch, ab, modified, renamed, untracked, and conflict', () => {
    const raw = [
      '# branch.oid abcdef',
      '# branch.head main',
      '# branch.upstream origin/main',
      '# branch.ab +3 -1',
      '1 .M N... 100644 100644 100644 aaa bbb docs/chapter_01.md',
      '2 R. N... 100644 100644 100644 aaa bbb R100 docs/new_name.md',
      'docs/old_name.md',
      'u UU N... 100644 100644 100644 100644 aaa bbb ccc conflict.md',
      '? notes/todo.md',
      '',
    ].join('\0');

    const parsed = parseGitStatusPorcelainV2(raw);
    expect(parsed.branch).toBe('main');
    expect(parsed.upstream).toBe('origin/main');
    expect(parsed.ahead).toBe(3);
    expect(parsed.behind).toBe(1);
    expect(parsed.detached).toBe(false);
    expect(parsed.files).toEqual([
      { path: 'docs/chapter_01.md', xy: '.M', status: 'modified', staged: false, unstaged: true },
      {
        path: 'docs/new_name.md',
        origPath: 'docs/old_name.md',
        xy: 'R.',
        status: 'renamed',
        staged: true,
        unstaged: false,
      },
      { path: 'conflict.md', xy: 'UU', status: 'conflicted', staged: true, unstaged: true },
      { path: 'notes/todo.md', xy: '??', status: 'untracked', staged: false, unstaged: true },
    ]);

    const maps = buildGitStatusMaps(parsed.files);
    expect(maps.fileStatuses.get('docs/chapter_01.md')).toBe('modified');
    expect(maps.fileStatuses.get('notes/todo.md')).toBe('untracked');
    expect(maps.dirChanges.has('docs')).toBe(true);
    expect(maps.dirChanges.has('notes')).toBe(true);
    expect(maps.dirChanges.has('other')).toBe(false);

    const groups = groupGitFiles(parsed.files);
    expect(groups.map((g) => g.key)).toEqual(['conflicted', 'modified', 'renamed', 'untracked']);
    expect(gitStatusBadgeMeta('modified').letter).toBe('M');
    expect(gitStatusBadgeMeta('untracked').letter).toBe('U');
    expect(detectDiffLanguage('chapter_01.md')).toBe('markdown');
  });

  it('validates clone URLs strictly and rejects dangerous protocols or flags', () => {
    expect(normalizeGitCloneUrl('owner/repo')).toEqual({
      ok: true,
      url: 'https://github.com/owner/repo.git',
      repoName: 'repo',
      isGitHub: true,
    });
    expect(normalizeGitCloneUrl('https://github.com/openai/docs')).toEqual({
      ok: true,
      url: 'https://github.com/openai/docs',
      repoName: 'docs',
      isGitHub: true,
    });
    expect(normalizeGitCloneUrl('git@github.com:org/book.git')).toEqual({
      ok: true,
      url: 'git@github.com:org/book.git',
      repoName: 'book',
      isGitHub: true,
    });

    for (const bad of [
      '',
      '--upload-pack=sh',
      'file:///etc/passwd',
      'ext::sh -c id',
      'http://github.com/a/b',
      'https://user:secret@github.com/a/b',
      'https://github.com/a/b with space',
    ]) {
      expect(normalizeGitCloneUrl(bad).ok).toBe(false);
      expect(serverNormalizeCloneUrl(bad).ok).toBe(false);
    }

    expect(sanitizeRemoteUrl('https://x-access-token:ghp_secret@github.com/owner/repo.git')).toBe(
      'https://github.com/owner/repo.git',
    );
    expect(isValidBranchName('main')).toBe(true);
    expect(isValidBranchName('feature/git-ui')).toBe(true);
    expect(isValidBranchName('-evil')).toBe(false);
    expect(isValidBranchName('a..b')).toBe(false);
  });

  it('redacts raw tokens, base64 basic auth headers, and embedded URL credentials', () => {
    const token = 'ghp_TestSecretToken12345';
    const b64 = Buffer.from(`x-access-token:${token}`, 'utf8').toString('base64');
    const raw = `fatal: unable to access https://user:${token}@github.com/o/r.git header AUTHORIZATION: basic ${b64}`;
    const cleaned = redactSecrets(raw, token);
    expect(cleaned).not.toContain(token);
    expect(cleaned).not.toContain(b64);
    expect(cleaned).toContain('***');
  });
});

describe('Node git helpers against a real local git repository', () => {
  it('handles non-repo directories cleanly and performs status, diff, commit, and path confinement', async () => {
    const nonRepo = makeTempDir('matan-non-repo-');
    const nonRepoStatus = await getLibraryGitStatusForDir(nonRepo);
    expect(nonRepoStatus.ok).toBe(true);
    expect(nonRepoStatus.isRepo).toBe(false);

    const repo = makeTempDir('matan-git-repo-');
    execFileSync('git', ['init', '-b', 'main'], { cwd: repo });
    execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: repo });
    execFileSync('git', ['config', 'user.name', 'Test User'], { cwd: repo });

    const docPath = path.join(repo, 'chapter_01.md');
    fs.writeFileSync(docPath, '# Hello\n\nLine 1\n', 'utf8');

    const initialStatus = await getLibraryGitStatusForDir(repo);
    expect(initialStatus.ok).toBe(true);
    expect(initialStatus.isRepo).toBe(true);
    expect(initialStatus.branch).toBe('main');
    expect(initialStatus.files.some((f) => f.path === 'chapter_01.md' && f.status === 'untracked')).toBe(
      true,
    );

    // Commit untracked file
    const commit1 = await commitLibraryGitForDir(repo, 'Initial commit', ['chapter_01.md']);
    expect(commit1.ok).toBe(true);
    expect(commit1.commitHash).toBeTruthy();
    expect(commit1.status?.hasChanges).toBe(false);

    // Modify file and inspect diff
    fs.writeFileSync(docPath, '# Hello\n\nLine 1\nLine 2\n', 'utf8');
    const modStatus = await getLibraryGitStatusForDir(repo);
    expect(modStatus.dirtyCount).toBe(1);
    expect(modStatus.files[0].status).toBe('modified');

    const diff = await getLibraryGitDiffForDir(repo, 'chapter_01.md');
    expect(diff.ok).toBe(true);
    expect(diff.original).toContain('Line 1');
    expect(diff.original).not.toContain('Line 2');
    expect(diff.modified).toContain('Line 2');

    // Path traversal must be rejected
    const escapeDiff = await getLibraryGitDiffForDir(repo, '../outside.md');
    expect(escapeDiff.ok).toBe(false);
    expect(escapeDiff.errorCode).toBe('invalid_path');

    const escapeCommit = await commitLibraryGitForDir(repo, 'Bad', ['../outside.md']);
    expect(escapeCommit.ok).toBe(false);
    expect(escapeCommit.errorCode).toBe('invalid_path');

    // Commit modified file
    const commit2 = await commitLibraryGitForDir(repo, 'Add line 2', ['chapter_01.md']);
    expect(commit2.ok).toBe(true);
    expect(commit2.status?.dirtyCount).toBe(0);
    // real git subprocesses (init/config/status/diff/commit) can exceed the
    // default 5 s timeout when the full suite runs under worker load
  }, 20_000);
});
