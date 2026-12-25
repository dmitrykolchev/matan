import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viewerDir = path.join(rootDir, 'viewer');
const requiredPaths = [
  path.join(viewerDir, 'node_modules', '.bin'),
  path.join(viewerDir, 'node_modules', 'vite'),
  path.join(viewerDir, 'node_modules', 'fflate'),
];

const ready = requiredPaths.every((p) => fs.existsSync(p));
if (!ready) {
  console.log('viewer/node_modules is missing — running npm install in viewer/...');
  const res = spawnSync('npm', ['install', '--no-audit', '--no-fund'], {
    cwd: viewerDir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (res.error) {
    console.error('Failed to install viewer dependencies:', res.error.message);
    process.exit(1);
  }
  process.exit(res.status ?? 0);
}
