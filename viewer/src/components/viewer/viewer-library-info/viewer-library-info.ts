import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { classifyFileKind, fileBadgeLabel, formatFileSize } from '../../../domain/file-types';
import type { LibraryEntryMeta } from '../../../domain/libraries';
import {
  iconCheck,
  iconCopy,
  iconFile,
  iconFileCode,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconImage,
  iconInfo,
  iconTable,
  iconX,
} from '../../common/icons';
import baseStyles from '../../../styles/reset.css';
import styles from './viewer-library-info.css';

@customElement('viewer-library-info')
export class ViewerLibraryInfo extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ attribute: false }) meta: LibraryEntryMeta | null = null;
  @property({ type: Boolean }) loading = false;
  @property({ attribute: false }) customPluginExts: string[] = [];

  @state() private copied = false;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  static styles = [baseStyles, styles];

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  private emitClose(): void {
    this.dispatchEvent(new CustomEvent('lib-info-close', { bubbles: true, composed: true }));
  }

  private async copyPath(value: string): Promise<void> {
    if (!value) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      this.copied = true;
      if (this.copyTimer) clearTimeout(this.copyTimer);
      this.copyTimer = setTimeout(() => {
        this.copied = false;
        this.copyTimer = null;
      }, 1600);
    } catch {
      // clipboard denied or unavailable
    }
  }

  private formatTimestamp(ms: number | undefined): string {
    if (!ms || !Number.isFinite(ms)) return '—';
    const locale = this.lang === 'ru' ? 'ru-RU' : 'en-US';
    try {
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(ms));
    } catch {
      return new Date(ms).toLocaleString();
    }
  }

  private describeItem(meta: LibraryEntryMeta) {
    const lib = getTranslation(this.lang).libraries;
    if (meta.kind === 'dir') {
      const baseType = meta.isRoot ? lib.infoTypeRoot : lib.infoTypeFolder;
      return {
        typeLabel: meta.isSymlink ? `${baseType} · ${lib.infoTypeSymlink}` : baseType,
        badge: meta.isRoot ? 'ROOT' : 'DIR',
        icon: meta.isRoot ? iconFolderOpen(15) : iconFolder(15),
        iconCls: '',
      };
    }

    const extSet = this.customPluginExts.length ? new Set(this.customPluginExts) : undefined;
    const kind = classifyFileKind(meta.path || meta.name, extSet);
    let baseType = lib.infoTypeCode;
    let icon = iconFileCode(15);
    let iconCls = 'is-code';
    switch (kind) {
      case 'markdown':
        baseType = lib.infoTypeMarkdown;
        icon = iconFileText(15);
        iconCls = 'is-markdown';
        break;
      case 'image':
        baseType = lib.infoTypeImage;
        icon = iconImage(15);
        iconCls = 'is-image';
        break;
      case 'convertible-text':
        baseType = lib.infoTypeData;
        icon = iconTable(15);
        iconCls = 'is-data';
        break;
      case 'convertible-binary':
      case 'binary':
        baseType = lib.infoTypeBinary;
        icon = iconFile(15);
        iconCls = 'is-binary';
        break;
      case 'code':
      default:
        break;
    }

    const extLabel = meta.ext ? ` (${meta.ext})` : '';
    return {
      typeLabel: `${baseType}${extLabel}${meta.isSymlink ? ` · ${lib.infoTypeSymlink}` : ''}`,
      badge: fileBadgeLabel(meta.name) || (meta.ext ? meta.ext.slice(1).toUpperCase() : 'FILE'),
      icon,
      iconCls,
    };
  }

  private formatCountPair(direct: number | undefined, total: number | undefined, truncated: boolean | undefined): string {
    const lib = getTranslation(this.lang).libraries;
    const fmt = (n: number) => n.toLocaleString(this.lang === 'ru' ? 'ru-RU' : 'en-US');
    if (direct === undefined && total === undefined) return '—';
    const suffix = truncated ? '+' : '';
    if (direct !== undefined && total !== undefined && total !== direct) {
      return lib.infoDirectTotal
        .replace('{direct}', fmt(direct))
        .replace('{total}', `${fmt(total)}${suffix}`);
    }
    const val = direct ?? total ?? 0;
    return `${fmt(val)}${suffix}`;
  }

  render() {
    const lib = getTranslation(this.lang).libraries;
    const meta = this.meta;
    const desc = meta ? this.describeItem(meta) : null;
    const displayPath = meta ? (meta.path || meta.absPath || '/') : '';
    const copyTarget = meta ? (meta.absPath || meta.path || '') : '';
    const fmtNum = (n: number) => n.toLocaleString(this.lang === 'ru' ? 'ru-RU' : 'en-US');

    return html`
      <aside class="info-panel" aria-label="${lib.infoTitle}">
        <header class="info-head">
          <span class="info-icon ${desc?.iconCls ?? ''}">
            ${desc ? desc.icon : iconInfo(14)}
          </span>
          <div class="info-title-wrap">
            <span class="info-name" title="${meta?.name ?? lib.infoTitle}">
              ${meta?.name ?? lib.infoTitle}
            </span>
          </div>
          ${desc ? html`<span class="info-badge">${desc.badge}</span>` : nothing}
          <button
            type="button"
            class="info-close-btn"
            title="${lib.infoToggleHide}"
            aria-label="${lib.infoToggleHide}"
            @click="${() => this.emitClose()}"
          >
            ${iconX(12)}
          </button>
        </header>

        <div class="info-body">
          ${!meta
            ? html`
                <div class="info-empty">
                  ${iconInfo(18)}
                  <span>${lib.infoEmpty}</span>
                </div>
              `
            : html`
                <div class="info-status-slot" aria-live="polite">
                  ${this.loading ? lib.infoLoading : ''}
                </div>
                <dl class="info-grid">
                  <dt class="info-label">${lib.infoType}</dt>
                  <dd class="info-value" title="${desc?.typeLabel ?? ''}">${desc?.typeLabel ?? '—'}</dd>

                  ${meta.kind === 'dir'
                    ? html`
                        ${meta.directFiles !== undefined || meta.totalFiles !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoFiles}</dt>
                              <dd class="info-value is-mono">
                                ${this.formatCountPair(meta.directFiles, meta.totalFiles, meta.truncated)}
                              </dd>
                            `
                          : nothing}
                        ${meta.directDirs !== undefined || meta.totalDirs !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoSubfolders}</dt>
                              <dd class="info-value is-mono">
                                ${this.formatCountPair(meta.directDirs, meta.totalDirs, meta.truncated)}
                              </dd>
                            `
                          : nothing}
                        ${meta.totalSize !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoSize}</dt>
                              <dd
                                class="info-value is-mono"
                                title="${lib.infoSizeBytes.replace('{n}', fmtNum(meta.totalSize))}"
                              >
                                ${meta.truncated ? '~' : ''}${formatFileSize(meta.totalSize)}
                              </dd>
                            `
                          : nothing}
                      `
                    : html`
                        <dt class="info-label">${lib.infoSize}</dt>
                        <dd
                          class="info-value is-mono"
                          title="${lib.infoSizeBytes.replace('{n}', fmtNum(meta.size))}"
                        >
                          ${formatFileSize(meta.size)}
                        </dd>
                        ${meta.lines !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoLines}</dt>
                              <dd class="info-value is-mono">${fmtNum(meta.lines)}</dd>
                            `
                          : nothing}
                        ${meta.words !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoWords}</dt>
                              <dd class="info-value is-mono">${fmtNum(meta.words)}</dd>
                            `
                          : nothing}
                        ${meta.chars !== undefined
                          ? html`
                              <dt class="info-label">${lib.infoChars}</dt>
                              <dd class="info-value is-mono">${fmtNum(meta.chars)}</dd>
                            `
                          : nothing}
                        ${meta.encoding
                          ? html`
                              <dt class="info-label">${lib.infoEncoding}</dt>
                              <dd class="info-value is-mono">${meta.encoding}</dd>
                            `
                          : nothing}
                        ${meta.mime
                          ? html`
                              <dt class="info-label">${lib.infoMime}</dt>
                              <dd class="info-value is-mono" title="${meta.mime}">${meta.mime}</dd>
                            `
                          : nothing}
                      `}

                  <dt class="info-label">${lib.infoModified}</dt>
                  <dd class="info-value is-mono">${this.formatTimestamp(meta.mtimeMs)}</dd>

                  ${meta.birthtimeMs
                    ? html`
                        <dt class="info-label">${lib.infoCreated}</dt>
                        <dd class="info-value is-mono">${this.formatTimestamp(meta.birthtimeMs)}</dd>
                      `
                    : nothing}

                  ${meta.readonly !== undefined || meta.permissions
                    ? html`
                        <dt class="info-label">${lib.infoPermissions}</dt>
                        <dd
                          class="info-value is-mono"
                          title="${[
                            meta.readonly ? lib.infoReadOnly : lib.infoReadWrite,
                            meta.permissions,
                          ]
                            .filter(Boolean)
                            .join(' · ')}"
                        >
                          ${meta.readonly ? lib.infoReadOnly : lib.infoReadWrite}${meta.permissions
                            ? ` (${meta.permissions})`
                            : ''}
                        </dd>
                      `
                    : nothing}

                  <dt class="info-label">${lib.infoPath}</dt>
                  <dd class="info-value">
                    <div class="info-path-row">
                      <span class="info-path-text" title="${meta.absPath || displayPath}">
                        ${displayPath}
                      </span>
                      ${copyTarget
                        ? html`
                            <button
                              type="button"
                              class="info-copy-btn ${this.copied ? 'is-copied' : ''}"
                              title="${this.copied ? lib.infoCopied : lib.infoCopyPath}"
                              aria-label="${this.copied ? lib.infoCopied : lib.infoCopyPath}"
                              @click="${() => void this.copyPath(copyTarget)}"
                            >
                              ${this.copied ? iconCheck(12) : iconCopy(12)}
                            </button>
                          `
                        : nothing}
                    </div>
                  </dd>
                </dl>
              `}
        </div>
      </aside>
    `;
  }
}
