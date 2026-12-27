import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import contract from './fixtures/api-contract.json';
import { isValidLibraryId, isWebLibraryApiAllowed, startServer } from '../server.js';
import {
  getLibraryGitDiffForDir,
  initLibraryGitForDir,
  isValidBranchName as serverIsValidBranchName,
  normalizeCloneUrl as serverNormalizeCloneUrl,
  redactSecrets as serverRedactSecrets,
  sanitizeRemoteUrl as serverSanitizeRemoteUrl,
} from '../routes/git.js';
import { makeLibraryDocPath, parseLibraryDocPath } from '../src/domain/libraries';
import {
  isValidBranchName,
  normalizeGitCloneUrl,
  parseGitStatusPorcelainV2,
  sanitizeRemoteUrl,
} from '../src/domain/library-git';

const here = path.dirname(fileURLToPath(import.meta.url));
const viewerDir = path.resolve(here, '..');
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

describe('shared API contract fixtures (TS + Node)', () => {
  it('enforces strict webLibrary allowlist policy via helper and live HTTP server', async () => {
    for (const entry of contract.webLibraryPolicy.allowed) {
      const pathname = entry.path.split('?')[0];
      expect(
        isWebLibraryApiAllowed(pathname, entry.method),
        `expected allowed: ${entry.method} ${entry.path}`,
      ).toBe(true);
    }

    for (const entry of contract.webLibraryPolicy.denied) {
      const pathname = entry.path.split('?')[0];
      expect(
        isWebLibraryApiAllowed(pathname, entry.method),
        `expected denied: ${entry.method} ${entry.path}`,
      ).toBe(false);
    }

    const libraryDir = makeTempDir('matan-contract-lib-');
    const srv = await startServer({
      distDir: path.join(viewerDir, 'dist'),
      root: '',
      booksDir: '',
      libraryDir,
      webLibrary: true,
      port: 0,
      host: '127.0.0.1',
    });

    const baseUrl = `http://127.0.0.1:${srv.port}`;
    try {
      for (const entry of contract.webLibraryPolicy.allowed) {
        const res = await fetch(`${baseUrl}${entry.path}`, {
          method: entry.method,
          headers: entry.method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
          body: entry.method === 'POST' ? JSON.stringify({}) : undefined,
        });
        expect(
          res.status,
          `allowed route returned 403: ${entry.method} ${entry.path}`,
        ).not.toBe(403);
      }

      for (const entry of contract.webLibraryPolicy.denied) {
        const res = await fetch(`${baseUrl}${entry.path}`, {
          method: entry.method,
          headers: entry.method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
          body: entry.method === 'POST' ? JSON.stringify({}) : undefined,
        });
        expect(
          res.status,
          `denied route was not blocked: ${entry.method} ${entry.path}`,
        ).toBe(403);
      }
    } finally {
      await new Promise<void>((resolve) => srv.server.close(() => resolve()));
    }
  });

  it('validates web library IDs consistently', () => {
    for (const id of contract.webLibraryIds.valid) {
      expect(isValidLibraryId(id), `expected valid id: ${id}`).toBe(true);
    }
    for (const id of contract.webLibraryIds.invalid) {
      expect(isValidLibraryId(id), `expected invalid id: ${id}`).toBe(false);
    }
  });

  it('round-trips encoded lib: paths, parses legacy paths, and rejects malformed ones', () => {
    for (const item of contract.libraryDocPaths.roundTrip) {
      const encoded = makeLibraryDocPath(item.libraryId, item.relPath);
      expect(parseLibraryDocPath(encoded)).toEqual(item);
    }
    for (const item of contract.libraryDocPaths.legacy) {
      expect(parseLibraryDocPath(item.raw)).toEqual(item.expected);
    }
    for (const raw of contract.libraryDocPaths.invalid) {
      expect(parseLibraryDocPath(raw), `expected null for: ${raw}`).toBeNull();
    }
  });

  it('matches Git clone URL validation between domain TS and Node server', () => {
    for (const item of contract.gitCloneUrls.valid) {
      const tsOut = normalizeGitCloneUrl(item.input);
      const nodeOut = serverNormalizeCloneUrl(item.input);
      expect(tsOut.ok, `TS rejected valid URL: ${item.input}`).toBe(true);
      expect(nodeOut.ok, `Node rejected valid URL: ${item.input}`).toBe(true);
      expect(tsOut.url).toBe(item.expectedUrl);
      expect(nodeOut.url).toBe(item.expectedUrl);
      expect(tsOut.repoName).toBe(item.expectedRepoName);
      expect(nodeOut.repoName).toBe(item.expectedRepoName);
    }
    for (const bad of contract.gitCloneUrls.invalid) {
      expect(normalizeGitCloneUrl(bad).ok, `TS accepted invalid URL: ${bad}`).toBe(false);
      expect(serverNormalizeCloneUrl(bad).ok, `Node accepted invalid URL: ${bad}`).toBe(false);
    }
  });

  it('matches Git branch validation, remote URL sanitization, and secret redaction', () => {
    for (const branch of contract.gitBranchNames.valid) {
      expect(isValidBranchName(branch), `TS rejected branch: ${branch}`).toBe(true);
      expect(serverIsValidBranchName(branch), `Node rejected branch: ${branch}`).toBe(true);
    }
    for (const branch of contract.gitBranchNames.invalid) {
      expect(isValidBranchName(branch), `TS accepted branch: ${branch}`).toBe(false);
      expect(serverIsValidBranchName(branch), `Node accepted branch: ${branch}`).toBe(false);
    }

    for (const item of contract.gitRemoteSanitize) {
      expect(sanitizeRemoteUrl(item.input)).toBe(item.expected);
      expect(serverSanitizeRemoteUrl(item.input)).toBe(item.expected);
    }

    for (const item of contract.gitSecretRedaction) {
      const redacted = serverRedactSecrets(item.input, item.token);
      for (const secret of item.mustNotContain) {
        expect(redacted).not.toContain(secret);
      }
      for (const marker of item.mustContain) {
        expect(redacted).toContain(marker);
      }
    }
  });

  it('parses canonical porcelain v2 status output and confines Git diff paths', async () => {
    const raw = [...contract.gitStatusPorcelainV2.rawRecords, ''].join('\0');
    const parsed = parseGitStatusPorcelainV2(raw);
    expect(parsed.branch).toBe(contract.gitStatusPorcelainV2.expected.branch);
    expect(parsed.upstream).toBe(contract.gitStatusPorcelainV2.expected.upstream);
    expect(parsed.ahead).toBe(contract.gitStatusPorcelainV2.expected.ahead);
    expect(parsed.behind).toBe(contract.gitStatusPorcelainV2.expected.behind);
    expect(parsed.detached).toBe(contract.gitStatusPorcelainV2.expected.detached);
    expect(
      parsed.files.map((f) => ({
        path: f.path,
        ...(f.origPath ? { origPath: f.origPath } : {}),
        status: f.status,
        staged: f.staged,
        unstaged: f.unstaged,
      })),
    ).toEqual(contract.gitStatusPorcelainV2.expected.files);

    const repo = makeTempDir('matan-contract-git-');
    execFileSync('git', ['init', '-b', 'main'], { cwd: repo });
    execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: repo });
    execFileSync('git', ['config', 'user.name', 'Test User'], { cwd: repo });
    fs.mkdirSync(path.join(repo, 'docs'), { recursive: true });
    fs.writeFileSync(path.join(repo, 'chapter_01.md'), '# One\n', 'utf8');
    fs.writeFileSync(path.join(repo, 'docs', 'chapter_02.md'), '# Two\n', 'utf8');

    for (const rel of contract.gitPathConfinement.rejected) {
      const out = await getLibraryGitDiffForDir(repo, rel);
      expect(out.ok, `expected rejected path: ${rel}`).toBe(false);
      expect(out.errorCode).toBe('invalid_path');
    }
    for (const rel of contract.gitPathConfinement.allowed) {
      const out = await getLibraryGitDiffForDir(repo, rel);
      expect(out.ok, `expected allowed path: ${rel}`).toBe(true);
    }
  });

  it('initializes a repository for an existing folder and stays idempotent', async () => {
    const dir = makeTempDir('matan-contract-git-init-');
    fs.writeFileSync(path.join(dir, 'chapter_01.md'), '# One\n', 'utf8');

    const first = await initLibraryGitForDir(dir);
    expect(first.ok).toBe(true);
    expect(first.status?.isRepo).toBe(true);
    expect(fs.existsSync(path.join(dir, '.git'))).toBe(true);

    // already a repository: idempotent success, history untouched
    const second = await initLibraryGitForDir(dir);
    expect(second.ok).toBe(true);
    expect(second.summary).toContain('already initialized');
    expect(second.status?.isRepo).toBe(true);
  });
});
