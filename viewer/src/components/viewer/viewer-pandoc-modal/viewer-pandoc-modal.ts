import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  isTauri,
  pickPandocOutputFile,
  pickPandocSourceFile,
  pickPandocTargetDir,
} from '../../../domain/api';
import {
  buildPandocOutputName,
  detectPandocFormatFromPath,
  formatBytesCompact,
  formatPandocPathPlaceholder,
  getPandocFormat,
  getPathBaseName,
  getPathDirName,
  joinPlatformPath,
  normalizePlatformPath,
  PANDOC_FORMATS,
  stripKnownDocumentExtension,
  type PandocExportRequest,
  type PandocExportResult,
  type PandocExportScope,
  type PandocFormatId,
  type PandocImportMode,
  type PandocImportRequest,
  type PandocImportResult,
  type PandocInstallProgress,
  type PandocMathMode,
  type PandocStatus,
} from '../../../domain/pandoc';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import '../../common/app-button/app-button';
import '../../common/app-input/app-input';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import '../../common/app-modal/app-modal';
import '../../common/app-select/app-select';
import type { SelectChangeDetail, SelectOption } from '../../common/app-select/app-select';
import { iconFolder } from '../../common/icons';
import styles from './viewer-pandoc-modal.css';

export type PandocModalModeView = null | 'install' | 'import' | 'export';

export interface PandocQuickDir {
  label: string;
  path: string;
}

@customElement('viewer-pandoc-modal')
export class ViewerPandocModal extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ type: String }) mode: PandocModalModeView = null;
  @property({ attribute: false }) status: PandocStatus | null = null;
  @property({ attribute: false }) installProgress: PandocInstallProgress | null = null;
  @property({ type: Boolean }) busy = false;
  @property({ type: String }) error = '';
  @property({ attribute: false }) importResult: PandocImportResult | null = null;
  @property({ attribute: false }) exportResult: PandocExportResult | null = null;

  @property({ type: String }) defaultTargetDir = '';
  @property({ attribute: false }) quickDirs: PandocQuickDir[] = [];
  @property({ type: String }) defaultExportBaseName = 'document';
  @property({ type: String }) defaultExportDir = '';
  @property({ type: String }) defaultDocTitle = '';
  @property({ type: String }) defaultDocPath = '';
  @property({ type: String }) defaultBookTitle = '';
  @property({ type: String }) defaultBookPath = '';
  @property({ type: Number }) defaultBookChapterCount = 0;
  @property({ type: Boolean }) hasDocument = false;
  @property({ type: Boolean }) hasBook = false;

  // Import form state
  @state() private importSourcePath = '';
  @state() private importFormat: PandocFormatId | 'auto' = 'auto';
  @state() private importMode: PandocImportMode = 'single';
  @state() private importTargetDir = '';
  @state() private importOutputName = '';
  @state() private importSplitLevel: 0 | 1 | 2 = 1;
  @state() private importTitle = '';
  @state() private importAuthors = '';
  @state() private importLanguage = 'ru';
  @state() private importMediaSubdir = 'images';

  // Export form state
  @state() private exportScope: PandocExportScope = 'document';
  @state() private exportFormat: PandocFormatId = 'docx';
  @state() private exportOutputPath = '';
  @state() private exportToc = true;
  @state() private exportTocDepth = 2;
  @state() private exportNumberSections = false;
  @state() private exportStandalone = true;
  @state() private exportMathMode: PandocMathMode = 'native';

  private lastAutoOutputName = '';
  private lastAutoBookTitle = '';

  protected willUpdate(changed: PropertyValues) {
    const justOpened = changed.has('open') && this.open && !changed.get('open');
    const modeChanged = changed.has('mode') && this.open;
    if (justOpened || modeChanged) {
      this.syncDefaults(justOpened || modeChanged);
    }
  }

  private get platformHint(): string | undefined {
    return this.status?.platform || undefined;
  }

  private formatPath(raw: string): string {
    return normalizePlatformPath(raw, undefined, this.platformHint);
  }

  private buildScopeOutputName(scope: PandocExportScope, format: PandocFormatId): string {
    if (scope === 'book') {
      const bookBase = this.defaultBookTitle || getPathBaseName(this.defaultBookPath) || 'book';
      return buildPandocOutputName(bookBase, format, { stripExtension: false });
    }
    const docBase = this.defaultExportBaseName || getPathBaseName(this.defaultDocPath) || 'document';
    return buildPandocOutputName(docBase, format);
  }

  private buildDefaultExportPath(scope: PandocExportScope, format: PandocFormatId): string {
    const fileName = this.buildScopeOutputName(scope, format);
    const dir =
      scope === 'book'
        ? this.defaultBookPath || this.defaultTargetDir || this.defaultExportDir
        : this.defaultExportDir || this.defaultTargetDir || this.defaultBookPath;
    if (!dir) return fileName;
    return joinPlatformPath(dir, fileName, this.platformHint);
  }

  private syncDefaults(resetExportPath = false) {
    if (this.mode === 'import') {
      if (this.defaultTargetDir && (!this.importTargetDir || resetExportPath)) {
        this.importTargetDir = this.formatPath(this.defaultTargetDir);
      }
      if (!this.importLanguage) {
        this.importLanguage = this.lang === 'en' ? 'en' : 'ru';
      }
    } else if (this.mode === 'export') {
      const nextScope: PandocExportScope = this.hasDocument
        ? 'document'
        : this.hasBook
          ? 'book'
          : 'document';
      this.exportScope = nextScope;
      if (resetExportPath || !this.exportOutputPath) {
        this.exportOutputPath = this.buildDefaultExportPath(nextScope, this.exportFormat);
      }
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private isSameDir(a: string, b: string): boolean {
    const na = normalizePlatformPath(a, undefined, this.platformHint).replace(/[\\/]+$/, '');
    const nb = normalizePlatformPath(b, undefined, this.platformHint).replace(/[\\/]+$/, '');
    if (!na || !nb) return false;
    if (/^[A-Za-z]:/.test(na) || na.includes('\\')) {
      return na.toLowerCase() === nb.toLowerCase();
    }
    return na === nb;
  }

  private switchExportScope(scope: PandocExportScope) {
    if (this.exportScope === scope) return;
    this.exportScope = scope;
    const currentDir =
      getPathDirName(this.exportOutputPath, this.platformHint) ||
      (scope === 'book' ? this.defaultBookPath : this.defaultExportDir) ||
      this.defaultTargetDir;
    const fileName = this.buildScopeOutputName(scope, this.exportFormat);
    this.exportOutputPath = currentDir
      ? joinPlatformPath(currentDir, fileName, this.platformHint)
      : fileName;
  }

  private updateExportExtension(nextFormat: PandocFormatId) {
    this.exportFormat = nextFormat;
    const spec = getPandocFormat(nextFormat);
    if (!this.exportOutputPath) {
      this.exportOutputPath = this.buildDefaultExportPath(this.exportScope, nextFormat);
      return;
    }
    const dir = getPathDirName(this.exportOutputPath, this.platformHint);
    const currentName = getPathBaseName(this.exportOutputPath);
    const stem = stripKnownDocumentExtension(currentName) || 'document';
    const nextFile = `${stem}${spec.extension}`;
    this.exportOutputPath = dir
      ? joinPlatformPath(dir, nextFile, this.platformHint)
      : nextFile;
  }

  private async handleBrowseImportSource() {
    const startDir =
      getPathDirName(this.importSourcePath, this.platformHint) ||
      this.importTargetDir ||
      this.defaultTargetDir ||
      undefined;
    const picked = await pickPandocSourceFile(this.importFormat, startDir);
    if (!picked) return;
    const normPicked = this.formatPath(picked);
    this.importSourcePath = normPicked;
    const detected = detectPandocFormatFromPath(normPicked);
    if (detected && this.importFormat === 'auto') {
      this.importFormat = detected;
    }
    const stem = stripKnownDocumentExtension(getPathBaseName(normPicked)) || 'document';
    const nextAutoFile = `${stem}.md`;
    if (!this.importOutputName || this.importOutputName === this.lastAutoOutputName) {
      this.importOutputName = nextAutoFile;
      this.lastAutoOutputName = nextAutoFile;
    }
    if (!this.importTitle || this.importTitle === this.lastAutoBookTitle) {
      this.importTitle = stem;
      this.lastAutoBookTitle = stem;
    }
  }

  private async handleBrowseImportTargetDir() {
    const startDir = this.importTargetDir || this.defaultTargetDir || undefined;
    const picked = await pickPandocTargetDir(startDir);
    if (picked) {
      this.importTargetDir = this.formatPath(picked);
    }
  }

  private async handleBrowseExportOutput() {
    const currentDir =
      getPathDirName(this.exportOutputPath, this.platformHint) ||
      (this.exportScope === 'book' ? this.defaultBookPath : this.defaultExportDir) ||
      this.defaultTargetDir ||
      undefined;
    const currentFile =
      getPathBaseName(this.exportOutputPath) ||
      this.buildScopeOutputName(this.exportScope, this.exportFormat);
    const picked = await pickPandocOutputFile(currentFile, this.exportFormat, currentDir);
    if (picked) {
      this.exportOutputPath = this.formatPath(picked);
    }
  }

  private submitImport() {
    if (this.busy || !this.importSourcePath.trim() || !this.importTargetDir.trim()) return;
    const request: PandocImportRequest = {
      sourcePath: this.importSourcePath.trim(),
      format: this.importFormat,
      mode: this.importMode,
      targetDir: this.importTargetDir.trim(),
      outputName: this.importMode === 'single' ? this.importOutputName.trim() || undefined : undefined,
      splitLevel: this.importMode === 'book' ? this.importSplitLevel : undefined,
      title: this.importMode === 'book' ? this.importTitle.trim() || undefined : undefined,
      authors: this.importMode === 'book' ? this.importAuthors.trim() || undefined : undefined,
      language:
        this.importMode === 'book'
          ? (this.importLanguage.trim().slice(0, 2).toLowerCase() || undefined)
          : undefined,
      mediaSubdir: this.importMediaSubdir.trim() || 'images',
    };
    this.emit('pandoc-import-submit', request);
  }

  private submitExport() {
    if (this.busy || !this.exportOutputPath.trim()) return;
    const request: PandocExportRequest = {
      scope: this.exportScope,
      format: this.exportFormat,
      outputPath: this.exportOutputPath.trim(),
      title:
        this.exportScope === 'book'
          ? this.defaultBookTitle || undefined
          : this.defaultDocTitle || undefined,
      language: this.lang === 'en' ? 'en' : 'ru',
      toc: this.exportToc,
      tocDepth: this.exportToc ? this.exportTocDepth : undefined,
      numberSections: this.exportNumberSections,
      standalone: this.exportStandalone,
      mathMode: getPandocFormat(this.exportFormat).supportsMathMode ? this.exportMathMode : undefined,
    };
    this.emit('pandoc-export-submit', request);
  }

  private stageLabel(stage?: PandocInstallProgress['stage']): string {
    const p = getTranslation(this.lang).pandoc;
    switch (stage) {
      case 'downloading':
        return p.stageDownloading;
      case 'verifying':
        return p.stageVerifying;
      case 'extracting':
        return p.stageExtracting;
      case 'checking':
        return p.stageChecking;
      case 'done':
        return p.stageDone;
      case 'cancelled':
        return p.stageCancelled;
      case 'error':
        return p.stageError;
      default:
        return '';
    }
  }

  private getNormalizedQuickDirs(): PandocQuickDir[] {
    const out: PandocQuickDir[] = [];
    for (const qd of this.quickDirs) {
      const path = this.formatPath(qd.path);
      if (!path) continue;
      if (out.some((item) => this.isSameDir(item.path, path))) continue;
      out.push({ label: qd.label, path });
    }
    if (out.length === 0 && this.defaultTargetDir) {
      out.push({
        label: getTranslation(this.lang).pandoc.quickProjectRoot,
        path: this.formatPath(this.defaultTargetDir),
      });
    }
    return out;
  }

  private renderInstallBody() {
    const p = getTranslation(this.lang).pandoc;
    const st = this.status;
    const prog = this.installProgress;
    const total = prog?.totalBytes || st?.approxBytes || 0;
    const downloaded = prog?.downloadedBytes || 0;
    const pct = total > 0 ? Math.min(100, Math.round((downloaded / total) * 100)) : prog?.stage === 'done' ? 100 : 0;
    const stageText = prog ? this.stageLabel(prog.stage) : '';
    const feedbackError = this.error || (st?.state === 'error' ? st.error : '');
    const feedbackOk = prog?.stage === 'done';
    const installDirDisplay = st?.installDir ? this.formatPath(st.installDir) : '—';

    return html`
      <div class="pd-body">
        <p class="pd-desc">${p.installDesc}</p>

        <div class="pd-meta-grid">
          <span class="pd-meta-key">${p.installSourceLabel}</span>
          <span class="pd-meta-val" title="${st?.assetUrl || 'https://github.com/jgm/pandoc'}">
            ${st?.assetUrl || 'https://github.com/jgm/pandoc'}
          </span>

          <span class="pd-meta-key">${p.installVersionLabel}</span>
          <span class="pd-meta-val">${st?.pinnedVersion || '3.15'}</span>

          <span class="pd-meta-key">${p.installPlatformLabel}</span>
          <span class="pd-meta-val">${st?.platform || '—'}</span>

          <span class="pd-meta-key">${p.installSizeLabel}</span>
          <span class="pd-meta-val">${st?.approxBytes ? `~${formatBytesCompact(st.approxBytes)}` : '—'}</span>

          <span class="pd-meta-key">${p.installPathLabel}</span>
          <span class="pd-meta-val" title="${installDirDisplay}">${installDirDisplay}</span>
        </div>

        <div class="pd-progress-box">
          <div class="pd-progress-head">
            <span class="pd-progress-label">${stageText || '\u00A0'}</span>
            <span class="pd-progress-bytes">
              ${total > 0 && prog ? `${formatBytesCompact(downloaded)} / ${formatBytesCompact(total)} (${pct}%)` : '\u00A0'}
            </span>
          </div>
          <progress class="pd-progress" max="100" .value="${this.busy || prog ? pct : 0}"></progress>
        </div>

        <div class="pd-feedback ${feedbackError ? 'is-error' : feedbackOk ? 'is-ok' : ''}" role="status">
          ${feedbackError
            ? feedbackError
            : feedbackOk
              ? p.stageDone
              : prog?.stage === 'cancelled'
                ? p.stageCancelled
                : html`<span class="pd-feedback-empty">&nbsp;</span>`}
        </div>
      </div>
    `;
  }

  private renderInstallFooter() {
    const p = getTranslation(this.lang).pandoc;
    const unsupported = this.status ? !this.status.supported : false;
    return html`
      <div slot="footer" class="pd-footer">
        ${this.busy
          ? html`
              <app-button
                class="pd-btn-min"
                size="sm"
                variant="secondary"
                @click="${() => this.emit('pandoc-install-cancel')}"
              >
                ${p.installCancel}
              </app-button>
            `
          : html`
              <app-button
                size="sm"
                variant="secondary"
                @click="${() => this.emit('pandoc-close')}"
              >
                ${p.installClose}
              </app-button>
              <app-button
                class="pd-btn-min"
                size="sm"
                variant="primary"
                ?disabled="${unsupported}"
                @click="${() => this.emit('pandoc-install-confirm')}"
              >
                ${this.error ? p.installRetry : p.installConfirm}
              </app-button>
            `}
      </div>
    `;
  }

  private renderImportBody() {
    const p = getTranslation(this.lang).pandoc;
    const formatOptions: SelectOption[] = [
      { value: 'auto', label: p.formatAuto },
      ...PANDOC_FORMATS.map((f) => ({ value: f.id, label: f.label })),
    ];
    const splitOptions: SelectOption[] = [
      { value: '1', label: p.splitLevelH1 },
      { value: '2', label: p.splitLevelH2 },
      { value: '0', label: p.splitLevelNone },
    ];
    const res = this.importResult;
    const warnings = res?.warnings ?? [];
    const quickDirs = this.getNormalizedQuickDirs();
    const previewDir = this.importTargetDir.trim();
    const previewFile = this.importOutputName.trim() || 'document.md';
    const previewTarget =
      this.importMode === 'single'
        ? previewDir
          ? joinPlatformPath(previewDir, previewFile, this.platformHint)
          : previewFile
        : previewDir
          ? joinPlatformPath(previewDir, 'book.yaml, toc.yaml, chapter_NN.md', this.platformHint)
          : 'book.yaml, toc.yaml, chapter_NN.md';
    const sourcePlaceholder = formatPandocPathPlaceholder('source', 'docx', this.platformHint);
    const dirPlaceholder = formatPandocPathPlaceholder('dir', 'docx', this.platformHint);

    return html`
      <div class="pd-body">
        <div class="pd-section">
          <div class="pd-section-title">${p.sectionSource}</div>
          <div class="pd-field-row">
            <div class="pd-field-grow">
              <app-input
                label="${p.importSourceLabel}"
                .value="${this.importSourcePath}"
                placeholder="${sourcePlaceholder}"
                ?disabled="${this.busy}"
                @input="${(e: CustomEvent<InputChangeDetail>) => {
                  this.importSourcePath = e.detail.value;
                }}"
                @change="${(e: CustomEvent<InputChangeDetail>) => {
                  this.importSourcePath = e.detail.value;
                }}"
              ></app-input>
            </div>
            ${isTauri()
              ? html`
                  <app-button
                    class="pd-browse-btn"
                    size="md"
                    variant="outline"
                    ?disabled="${this.busy}"
                    @click="${() => void this.handleBrowseImportSource()}"
                  >
                    ${p.browseFile}
                  </app-button>
                `
              : nothing}
          </div>

          <div class="pd-grid-2">
            <app-select
              label="${p.formatLabel}"
              .value="${this.importFormat}"
              .options="${formatOptions}"
              ?disabled="${this.busy}"
              @change="${(e: CustomEvent<SelectChangeDetail>) => {
                this.importFormat = e.detail.value as PandocFormatId | 'auto';
              }}"
            ></app-select>

            <div class="pd-field-group">
              <span class="pd-field-label">${p.modeLabel}</span>
              <div class="pd-segmented" role="group" aria-label="${p.modeLabel}">
                <button
                  type="button"
                  class="pd-seg-btn ${this.importMode === 'single' ? 'is-active' : ''}"
                  ?disabled="${this.busy}"
                  @click="${() => {
                    this.importMode = 'single';
                  }}"
                >
                  ${p.modeSingle}
                </button>
                <button
                  type="button"
                  class="pd-seg-btn ${this.importMode === 'book' ? 'is-active' : ''}"
                  ?disabled="${this.busy}"
                  @click="${() => {
                    this.importMode = 'book';
                  }}"
                >
                  ${p.modeBook}
                </button>
              </div>
            </div>
          </div>

          <p class="pd-hint">
            ${this.importMode === 'book' ? p.modeBookHint : p.modeSingleHint}
          </p>
        </div>

        <div class="pd-section">
          <div class="pd-section-title">${p.sectionDestination}</div>
          <div class="pd-field-row">
            <div class="pd-field-grow">
              <app-input
                label="${p.targetDirLabel}"
                .value="${this.importTargetDir}"
                placeholder="${dirPlaceholder}"
                ?disabled="${this.busy}"
                @input="${(e: CustomEvent<InputChangeDetail>) => {
                  this.importTargetDir = e.detail.value;
                }}"
                @change="${(e: CustomEvent<InputChangeDetail>) => {
                  this.importTargetDir = e.detail.value;
                }}"
              ></app-input>
            </div>
            ${isTauri()
              ? html`
                  <app-button
                    class="pd-browse-btn"
                    size="md"
                    variant="outline"
                    ?disabled="${this.busy}"
                    @click="${() => void this.handleBrowseImportTargetDir()}"
                  >
                    ${p.browseFolder}
                  </app-button>
                `
              : nothing}
          </div>

          ${quickDirs.length > 0
            ? html`
                <div class="pd-quick-dirs">
                  ${quickDirs.map(
                    (qd) => html`
                      <button
                        type="button"
                        class="pd-quick-chip ${this.isSameDir(this.importTargetDir, qd.path) ? 'is-active' : ''}"
                        title="${qd.path}"
                        ?disabled="${this.busy}"
                        @click="${() => {
                          this.importTargetDir = qd.path;
                        }}"
                      >
                        ${iconFolder(13)}
                        <span>${qd.label}</span>
                      </button>
                    `,
                  )}
                </div>
              `
            : nothing}

          <div class="pd-grid-dest">
            ${this.importMode === 'single'
              ? html`
                  <app-input
                    label="${p.outputNameLabel}"
                    .value="${this.importOutputName}"
                    placeholder="${p.outputNamePlaceholder}"
                    ?disabled="${this.busy}"
                    @input="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importOutputName = e.detail.value;
                    }}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importOutputName = e.detail.value;
                    }}"
                  ></app-input>
                `
              : html`
                  <app-select
                    label="${p.splitLevelLabel}"
                    .value="${String(this.importSplitLevel)}"
                    .options="${splitOptions}"
                    ?disabled="${this.busy}"
                    @change="${(e: CustomEvent<SelectChangeDetail>) => {
                      const n = Number(e.detail.value);
                      this.importSplitLevel = n === 0 || n === 2 ? n : 1;
                    }}"
                  ></app-select>
                `}

            <app-input
              label="${p.mediaSubdirLabel}"
              .value="${this.importMediaSubdir}"
              placeholder="images"
              ?disabled="${this.busy}"
              @input="${(e: CustomEvent<InputChangeDetail>) => {
                this.importMediaSubdir = e.detail.value;
              }}"
              @change="${(e: CustomEvent<InputChangeDetail>) => {
                this.importMediaSubdir = e.detail.value;
              }}"
            ></app-input>
          </div>

          <div class="pd-preview-line">
            <span class="pd-preview-key">${p.previewOutputLabel}:</span>
            <span class="pd-preview-val" title="${previewTarget}">${previewTarget}</span>
          </div>
        </div>

        ${this.importMode === 'book'
          ? html`
              <div class="pd-section">
                <div class="pd-section-title">${p.sectionMetadata}</div>
                <app-input
                  label="${p.bookTitleLabel}"
                  .value="${this.importTitle}"
                  placeholder="${p.bookTitlePlaceholder}"
                  ?disabled="${this.busy}"
                  @input="${(e: CustomEvent<InputChangeDetail>) => {
                    this.importTitle = e.detail.value;
                  }}"
                  @change="${(e: CustomEvent<InputChangeDetail>) => {
                    this.importTitle = e.detail.value;
                  }}"
                ></app-input>

                <div class="pd-grid-authors-lang">
                  <app-input
                    label="${p.bookAuthorsLabel}"
                    .value="${this.importAuthors}"
                    placeholder="${p.bookAuthorsPlaceholder}"
                    ?disabled="${this.busy}"
                    @input="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importAuthors = e.detail.value;
                    }}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importAuthors = e.detail.value;
                    }}"
                  ></app-input>
                  <app-input
                    label="${p.bookLangLabel}"
                    .value="${this.importLanguage}"
                    placeholder="${p.bookLangPlaceholder}"
                    ?disabled="${this.busy}"
                    @input="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importLanguage = e.detail.value.slice(0, 2);
                    }}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.importLanguage = e.detail.value.slice(0, 2);
                    }}"
                  ></app-input>
                </div>
              </div>
            `
          : nothing}

        <div class="pd-feedback ${this.error ? 'is-error' : res?.ok ? 'is-ok' : ''}" role="status">
          ${this.error
            ? this.error
            : res?.ok
              ? html`
                  <div>
                    ${res.mode === 'book'
                      ? p.importSuccessBook
                      : p.importSuccessSingle}: ${this.formatPath(res.outputPath)}
                  </div>
                  ${warnings.length > 0
                    ? html`
                        <div class="pd-warnings-title">${p.warningsTitle}</div>
                        <ul class="pd-warnings-list">
                          ${warnings.map((w) => html`<li>${w}</li>`)}
                        </ul>
                      `
                    : nothing}
                `
              : html`<span class="pd-feedback-empty">&nbsp;</span>`}
        </div>
      </div>
    `;
  }

  private renderImportFooter() {
    const p = getTranslation(this.lang).pandoc;
    const canSubmit = !this.busy && Boolean(this.importSourcePath.trim()) && Boolean(this.importTargetDir.trim());
    return html`
      <div slot="footer" class="pd-footer">
        <app-button size="sm" variant="secondary" @click="${() => this.emit('pandoc-close')}">
          ${p.installClose}
        </app-button>
        ${this.importResult?.ok
          ? html`
              <app-button
                size="sm"
                variant="outline"
                @click="${() => this.emit('pandoc-open-result', this.importResult)}"
              >
                ${p.openResult}
              </app-button>
            `
          : nothing}
        <app-button
          class="pd-btn-min"
          size="sm"
          variant="primary"
          ?disabled="${!canSubmit}"
          @click="${() => this.submitImport()}"
        >
          ${this.busy ? p.importing : p.importAction}
        </app-button>
      </div>
    `;
  }

  private renderExportBody() {
    const p = getTranslation(this.lang).pandoc;
    const formatOptions: SelectOption[] = PANDOC_FORMATS.map((f) => ({ value: f.id, label: f.label }));
    const mathOptions: SelectOption[] = [
      { value: 'native', label: p.mathNative },
      { value: 'mathjax', label: p.mathMathJax },
      { value: 'katex', label: p.mathKatex },
      { value: 'plain', label: p.mathPlain },
    ];
    const tocDepthOptions: SelectOption[] = [1, 2, 3, 4].map((n) => ({ value: String(n), label: String(n) }));
    const spec = getPandocFormat(this.exportFormat);
    const res = this.exportResult;
    const warnings = res?.warnings ?? [];

    const isBook = this.exportScope === 'book';
    const targetName = isBook
      ? this.defaultBookTitle || getPathBaseName(this.defaultBookPath) || '—'
      : this.defaultDocTitle || getPathBaseName(this.defaultDocPath) || this.defaultExportBaseName || '—';
    const targetPath = this.formatPath(
      isBook
        ? this.defaultBookPath
        : this.defaultDocPath || this.defaultExportDir,
    );
    const outputPlaceholder = formatPandocPathPlaceholder('output', this.exportFormat, this.platformHint);

    return html`
      <div class="pd-body">
        <div class="pd-target-card">
          <div class="pd-target-head">
            <span class="pd-target-label">${p.exportTargetLabel}</span>
            <span class="pd-target-badge">${isBook ? p.scopeBook : p.scopeDocument}</span>
            ${isBook && this.defaultBookChapterCount > 0
              ? html`
                  <span class="pd-target-count">
                    ${p.exportChaptersCount.replace('{n}', String(this.defaultBookChapterCount))}
                  </span>
                `
              : nothing}
          </div>
          <div class="pd-target-name" title="${targetName}">${targetName}</div>
          ${targetPath
            ? html`<div class="pd-target-path" title="${targetPath}">${targetPath}</div>`
            : nothing}
        </div>

        <div class="pd-section">
          <div class="pd-section-title">${p.sectionDestination}</div>
          <div class="pd-grid-2">
            <div class="pd-field-group">
              <span class="pd-field-label">${p.scopeLabel}</span>
              <div class="pd-segmented" role="group" aria-label="${p.scopeLabel}">
                <button
                  type="button"
                  class="pd-seg-btn ${this.exportScope === 'document' ? 'is-active' : ''}"
                  ?disabled="${this.busy || !this.hasDocument}"
                  @click="${() => this.switchExportScope('document')}"
                >
                  ${p.scopeDocument}
                </button>
                <button
                  type="button"
                  class="pd-seg-btn ${this.exportScope === 'book' ? 'is-active' : ''}"
                  ?disabled="${this.busy || !this.hasBook}"
                  @click="${() => this.switchExportScope('book')}"
                >
                  ${p.scopeBook}
                </button>
              </div>
            </div>

            <app-select
              label="${p.formatLabel}"
              .value="${this.exportFormat}"
              .options="${formatOptions}"
              ?disabled="${this.busy}"
              @change="${(e: CustomEvent<SelectChangeDetail>) => {
                this.updateExportExtension(e.detail.value as PandocFormatId);
              }}"
            ></app-select>
          </div>

          <div class="pd-field-row">
            <div class="pd-field-grow">
              <app-input
                label="${p.outputPathLabel}"
                .value="${this.exportOutputPath}"
                placeholder="${outputPlaceholder}"
                ?disabled="${this.busy}"
                @input="${(e: CustomEvent<InputChangeDetail>) => {
                  this.exportOutputPath = e.detail.value;
                }}"
                @change="${(e: CustomEvent<InputChangeDetail>) => {
                  this.exportOutputPath = e.detail.value;
                }}"
              ></app-input>
            </div>
            ${isTauri()
              ? html`
                  <app-button
                    class="pd-browse-btn"
                    size="md"
                    variant="outline"
                    ?disabled="${this.busy}"
                    @click="${() => void this.handleBrowseExportOutput()}"
                  >
                    ${p.browseFile}
                  </app-button>
                `
              : nothing}
          </div>
        </div>

        <div class="pd-section">
          <div class="pd-section-title">${p.sectionOptions}</div>
          <div class="pd-checks">
            <label class="pd-check">
              <input
                type="checkbox"
                .checked="${this.exportToc}"
                ?disabled="${this.busy}"
                @change="${(e: Event) => {
                  this.exportToc = (e.target as HTMLInputElement).checked;
                }}"
              />
              <span>${p.tocLabel}</span>
            </label>
            <label class="pd-check">
              <input
                type="checkbox"
                .checked="${this.exportNumberSections}"
                ?disabled="${this.busy}"
                @change="${(e: Event) => {
                  this.exportNumberSections = (e.target as HTMLInputElement).checked;
                }}"
              />
              <span>${p.numberSectionsLabel}</span>
            </label>
            <label class="pd-check">
              <input
                type="checkbox"
                .checked="${this.exportStandalone}"
                ?disabled="${this.busy}"
                @change="${(e: Event) => {
                  this.exportStandalone = (e.target as HTMLInputElement).checked;
                }}"
              />
              <span>${p.standaloneLabel}</span>
            </label>
          </div>

          ${this.exportToc || spec.supportsMathMode
            ? html`
                <div class="pd-grid-2">
                  ${this.exportToc
                    ? html`
                        <app-select
                          label="${p.tocDepthLabel}"
                          .value="${String(this.exportTocDepth)}"
                          .options="${tocDepthOptions}"
                          ?disabled="${this.busy}"
                          @change="${(e: CustomEvent<SelectChangeDetail>) => {
                            this.exportTocDepth = Number(e.detail.value) || 2;
                          }}"
                        ></app-select>
                      `
                    : html`<div></div>`}
                  ${spec.supportsMathMode
                    ? html`
                        <app-select
                          label="${p.mathModeLabel}"
                          .value="${this.exportMathMode}"
                          .options="${mathOptions}"
                          ?disabled="${this.busy}"
                          @change="${(e: CustomEvent<SelectChangeDetail>) => {
                            this.exportMathMode = e.detail.value as PandocMathMode;
                          }}"
                        ></app-select>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>

        <div class="pd-feedback ${this.error ? 'is-error' : res?.ok ? 'is-ok' : ''}" role="status">
          ${this.error
            ? this.error
            : res?.ok
              ? html`
                  <div>
                    ${p.exportSuccess}: ${this.formatPath(res.outputPath)} (${formatBytesCompact(res.bytes)})
                  </div>
                  ${warnings.length > 0
                    ? html`
                        <div class="pd-warnings-title">${p.warningsTitle}</div>
                        <ul class="pd-warnings-list">
                          ${warnings.map((w) => html`<li>${w}</li>`)}
                        </ul>
                      `
                    : nothing}
                `
              : html`<span class="pd-feedback-empty">&nbsp;</span>`}
        </div>
      </div>
    `;
  }

  private renderExportFooter() {
    const p = getTranslation(this.lang).pandoc;
    const canSubmit = !this.busy && Boolean(this.exportOutputPath.trim()) && (this.hasDocument || this.hasBook);
    return html`
      <div slot="footer" class="pd-footer">
        <app-button size="sm" variant="secondary" @click="${() => this.emit('pandoc-close')}">
          ${p.installClose}
        </app-button>
        <app-button
          class="pd-btn-min"
          size="sm"
          variant="primary"
          ?disabled="${!canSubmit}"
          @click="${() => this.submitExport()}"
        >
          ${this.busy ? p.exporting : p.exportAction}
        </app-button>
      </div>
    `;
  }

  render() {
    const p = getTranslation(this.lang).pandoc;
    const caption =
      this.mode === 'import'
        ? p.importTitle
        : this.mode === 'export'
          ? p.exportTitle
          : p.installTitle;
    const modalSize = this.mode === 'install' ? 'md' : 'lg';
    const modalClass = this.mode === 'install' ? 'pd-modal-install' : 'pd-modal';

    return html`
      <app-modal
        class="${modalClass}"
        .open="${Boolean(this.open && this.mode)}"
        .caption="${caption}"
        size="${modalSize}"
        @close="${() => this.emit('pandoc-close')}"
      >
        ${this.mode === 'import'
          ? html`${this.renderImportBody()}${this.renderImportFooter()}`
          : this.mode === 'export'
            ? html`${this.renderExportBody()}${this.renderExportFooter()}`
            : html`${this.renderInstallBody()}${this.renderInstallFooter()}`}
      </app-modal>
    `;
  }
}
