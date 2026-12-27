import { html } from 'lit';
import {
  PANDOC_RELEASE_ASSETS,
  PANDOC_VERSION,
  type PandocInstallProgress,
  type PandocStatus,
} from '../../../domain/pandoc';
import type { SupportedLang } from '../../../types';
import './viewer-pandoc-modal';

export const DEMO_PANDOC_STATUS_MISSING: PandocStatus = {
  ok: true,
  state: 'missing',
  pinnedVersion: PANDOC_VERSION,
  installedVersion: '',
  platform: 'linux-amd64',
  supported: true,
  binaryPath: '',
  installDir: `/home/user/.local/share/matan-viewer/pandoc/${PANDOC_VERSION}`,
  assetUrl: PANDOC_RELEASE_ASSETS['linux-amd64'].url,
  assetFilename: PANDOC_RELEASE_ASSETS['linux-amd64'].filename,
  approxBytes: PANDOC_RELEASE_ASSETS['linux-amd64'].approxBytes,
  sha256: PANDOC_RELEASE_ASSETS['linux-amd64'].sha256,
  error: '',
};

export const DEMO_PANDOC_STATUS_INSTALLED: PandocStatus = {
  ...DEMO_PANDOC_STATUS_MISSING,
  state: 'installed',
  installedVersion: PANDOC_VERSION,
  binaryPath: `${DEMO_PANDOC_STATUS_MISSING.installDir}/pandoc`,
};

export const DEMO_PANDOC_PROGRESS: PandocInstallProgress = {
  stage: 'downloading',
  downloadedBytes: 18 * 1024 * 1024,
  totalBytes: PANDOC_RELEASE_ASSETS['linux-amd64'].approxBytes,
  message: 'Downloading Pandoc…',
};

export const title = 'Viewer / Pandoc Modal';

export function renderStory(
  lang: SupportedLang = 'ru',
  mode: 'install' | 'import' | 'export' = 'install',
) {
  return html`
    <viewer-pandoc-modal
      .open="${true}"
      .lang="${lang}"
      .mode="${mode}"
      .status="${mode === 'install' ? DEMO_PANDOC_STATUS_MISSING : DEMO_PANDOC_STATUS_INSTALLED}"
      .installProgress="${mode === 'install' ? DEMO_PANDOC_PROGRESS : null}"
      .hasDocument="${true}"
      .hasBook="${true}"
      defaultTargetDir="/home/user/books/analysis"
      defaultExportDir="/home/user/books/analysis"
      defaultExportBaseName="chapter_01"
      defaultDocTitle="Глава 1. Пределы"
      defaultDocPath="/home/user/books/analysis/chapter_01.md"
      defaultBookTitle="Курс математического анализа"
      defaultBookPath="/home/user/books/analysis"
      .defaultBookChapterCount="${12}"
    ></viewer-pandoc-modal>
  `;
}
