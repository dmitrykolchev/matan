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
        year: '2-digit',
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

  private renderMetrics(meta: LibraryEntryMeta) {
    const lib = getTranslation(this.lang).libraries;
    const fmt = (n: number) => n.toLocaleString(this.lang === 'ru' ? 'ru-RU' : 'en-US');

    if (meta.kind === 'dir') {
      const tiles: Array<{ label: string; value: string; title: string }> = [];
      if (meta.directFiles !== undefined || meta.totalFiles !== undefined) {
        const suffix = meta.truncated ? '+' : '';
        const val =
          meta.directFiles !== undefined &&
          meta.totalFiles !== undefined &&
          meta.totalFiles !== meta.directFiles
            ? `${fmt(meta.directFiles)} / ${fmt(meta.totalFiles)}${suffix}`
            : `${fmt(meta.directFiles ?? meta.totalFiles ?? 0)}${suffix}`;
        const title =
          meta.directFiles !== undefined &&
          meta.totalFiles !== undefined &&
          meta.totalFiles !== meta.directFiles
            ? lib.infoDirectTotal
                .replace('{direct}', fmt(meta.directFiles))
                .replace('{total}', `${fmt(meta.totalFiles)}${suffix}`)
            : val;
        tiles.push({ label: lib.infoFiles, value: val, title });
      }
      if (meta.directDirs !== undefined || meta.totalDirs !== undefined) {
        const suffix = meta.truncated ? '+' : '';
        const val =
          meta.directDirs !== undefined &&
          meta.totalDirs !== undefined &&
          meta.totalDirs !== meta.directDirs
            ? `${fmt(meta.directDirs)} / ${fmt(meta.totalDirs)}${suffix}`
            : `${fmt(meta.directDirs ?? meta.totalDirs ?? 0)}${suffix}`;
        const title =
          meta.directDirs !== undefined &&
          meta.totalDirs !== undefined &&
          meta.totalDirs !== meta.directDirs
            ? lib.infoDirectTotal
                .replace('{direct}', fmt(meta.directDirs))
                .replace('{total}', `${fmt(meta.totalDirs)}${suffix}`)
            : val;
        tiles.push({ label: lib.infoSubfolders, value: val, title });
      }
      if (meta.totalSize !== undefined) {
        tiles.push({
          label: lib.infoSize,
          value: `${meta.truncated ? '~' : ''}${formatFileSize(meta.totalSize)}`,
          title: lib.infoSizeBytes.replace('{n}', fmt(meta.totalSize)),
        });
      }
      if (tiles.length === 0) return nothing;
      const cls = tiles.length === 1 ? 'is-one' : tiles.length === 2 ? 'is-two' : '';
      return html`
        <div class="info-metrics ${cls}">
          ${tiles.map(
            (tile) => html`
              <div class="info-metric" title="${tile.title}">
                <span class="info-metric-val">${tile.value}</span>
                <span class="info-metric-lbl">${tile.label}</span>
              </div>
            `,
          )}
        </div>
      `;
    }

    const tiles: Array<{ label: string; value: string; title: string }> = [
      {
        label: lib.infoSize,
        value: formatFileSize(meta.size),
        title: lib.infoSizeBytes.replace('{n}', fmt(meta.size)),
      },
    ];
    if (meta.lines !== undefined) {
      tiles.push({
        label: lib.infoLines,
        value: fmt(meta.lines),
        title:
          meta.chars !== undefined
            ? `${fmt(meta.lines)} · ${lib.infoChars}: ${fmt(meta.chars)}`
            : fmt(meta.lines),
      });
    }
    if (meta.words !== undefined) {
      tiles.push({
        label: lib.infoWords,
        value: fmt(meta.words),
        title:
          meta.chars !== undefined
            ? `${fmt(meta.words)} · ${lib.infoChars}: ${fmt(meta.chars)}`
            : fmt(meta.words),
      });
    } else if (meta.encoding) {
      tiles.push({
        label: lib.infoEncoding,
        value: meta.encoding,
        title: meta.encoding,
      });
    }
    const cls = tiles.length === 1 ? 'is-one' : tiles.length === 2 ? 'is-two' : '';
    return html`
      <div class="info-metrics ${cls}">
        ${tiles.map(
          (tile) => html`
            <div class="info-metric" title="${tile.title}">
              <span class="info-metric-val">${tile.value}</span>
              <span class="info-metric-lbl">${tile.label}</span>
            </div>
          `,
        )}
      </div>
    `;
  }

  render() {
    const lib = getTranslation(this.lang).libraries;
    const meta = this.meta;
    const desc = meta ? this.describeItem(meta) : null;
    const displayPath = meta ? meta.path || meta.absPath || '/' : '';
    const copyTarget = meta ? meta.absPath || meta.path || '' : '';
    const hasAttrs = Boolean(
      meta &&
        (meta.encoding ||
          meta.mime ||
          meta.readonly !== undefined ||
          meta.permissions),
    );
    const formatValue = meta
      ? [meta.encoding, meta.mime].filter(Boolean).join(' · ')
      : '';
    const accessValue = meta
      ? `${meta.readonly ? lib.infoReadOnly : lib.infoReadWrite}${meta.permissions ? ` (${meta.permissions})` : ''}`
      : '';

    return html`
      <aside class="info-panel" aria-label="${lib.infoTitle}">
        <header class="info-head ${this.loading ? 'is-loading' : ''}">
          <span class="info-icon ${desc?.iconCls ?? ''}">
            ${desc ? desc.icon : iconInfo(14)}
          </span>
          <div class="info-title-wrap">
            <span class="info-name" title="${meta?.name ?? lib.infoTitle}">
              ${meta?.name ?? lib.infoTitle}
            </span>
            ${desc
              ? html`<span class="info-subtitle" title="${desc.typeLabel}">${desc.typeLabel}</span>`
              : nothing}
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
                  ${iconInfo(16)}
                  <span>${lib.infoEmpty}</span>
                </div>
              `
            : html`
                ${this.renderMetrics(meta)}

                <div class="info-dates ${meta.birthtimeMs ? '' : 'is-single'}">
                  <div class="info-meta-item">
                    <span class="info-meta-lbl">${lib.infoModified}</span>
                    <span class="info-meta-val is-mono">${this.formatTimestamp(meta.mtimeMs)}</span>
                  </div>
                  ${meta.birthtimeMs
                    ? html`
                        <div class="info-meta-item">
                          <span class="info-meta-lbl">${lib.infoCreated}</span>
                          <span class="info-meta-val is-mono">${this.formatTimestamp(meta.birthtimeMs)}</span>
                        </div>
                      `
                    : nothing}
                </div>

                ${hasAttrs
                  ? html`
                      <div class="info-attrs">
                        ${formatValue && meta.kind === 'file'
                          ? html`
                              <div class="info-attr-row">
                                <span class="info-attr-lbl">${meta.mime ? lib.infoMime : lib.infoEncoding}</span>
                                <span class="info-attr-val" title="${formatValue}">${formatValue}</span>
                              </div>
                            `
                          : nothing}
                        ${meta.readonly !== undefined || meta.permissions
                          ? html`
                              <div class="info-attr-row">
                                <span class="info-attr-lbl">${lib.infoPermissions}</span>
                                <span class="info-attr-val" title="${accessValue}">${accessValue}</span>
                              </div>
                            `
                          : nothing}
                      </div>
                    `
                  : nothing}

                <div class="info-path-bar">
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
              `}
        </div>
      </aside>
    `;
  }
}
