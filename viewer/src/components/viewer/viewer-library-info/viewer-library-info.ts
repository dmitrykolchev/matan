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

    let tiles: Array<{ label: string; value: string; title: string; muted?: boolean }>;
    if (meta.kind === 'dir') {
      const suffix = meta.truncated ? '+' : '';
      const hasFiles = meta.directFiles !== undefined || meta.totalFiles !== undefined;
      const filesVal = hasFiles
        ? meta.directFiles !== undefined &&
          meta.totalFiles !== undefined &&
          meta.totalFiles !== meta.directFiles
          ? `${fmt(meta.directFiles)} / ${fmt(meta.totalFiles)}${suffix}`
          : `${fmt(meta.directFiles ?? meta.totalFiles ?? 0)}${suffix}`
        : '—';
      const filesTitle =
        meta.directFiles !== undefined &&
        meta.totalFiles !== undefined &&
        meta.totalFiles !== meta.directFiles
          ? lib.infoDirectTotal
              .replace('{direct}', fmt(meta.directFiles))
              .replace('{total}', `${fmt(meta.totalFiles)}${suffix}`)
          : filesVal;

      const hasDirs = meta.directDirs !== undefined || meta.totalDirs !== undefined;
      const dirsVal = hasDirs
        ? meta.directDirs !== undefined &&
          meta.totalDirs !== undefined &&
          meta.totalDirs !== meta.directDirs
          ? `${fmt(meta.directDirs)} / ${fmt(meta.totalDirs)}${suffix}`
          : `${fmt(meta.directDirs ?? meta.totalDirs ?? 0)}${suffix}`
        : '—';
      const dirsTitle =
        meta.directDirs !== undefined &&
        meta.totalDirs !== undefined &&
        meta.totalDirs !== meta.directDirs
          ? lib.infoDirectTotal
              .replace('{direct}', fmt(meta.directDirs))
              .replace('{total}', `${fmt(meta.totalDirs)}${suffix}`)
          : dirsVal;

      const hasSize = meta.totalSize !== undefined;
      tiles = [
        { label: lib.infoFiles, value: filesVal, title: filesTitle, muted: !hasFiles },
        { label: lib.infoSubfolders, value: dirsVal, title: dirsTitle, muted: !hasDirs },
        {
          label: lib.infoSize,
          value: hasSize ? `${meta.truncated ? '~' : ''}${formatFileSize(meta.totalSize!)}` : '—',
          title: hasSize ? lib.infoSizeBytes.replace('{n}', fmt(meta.totalSize!)) : '',
          muted: !hasSize,
        },
      ];
    } else {
      tiles = [
        {
          label: lib.infoSize,
          value: formatFileSize(meta.size),
          title: lib.infoSizeBytes.replace('{n}', fmt(meta.size)),
        },
        {
          label: lib.infoLines,
          value: meta.lines !== undefined ? fmt(meta.lines) : '—',
          title:
            meta.lines !== undefined
              ? meta.chars !== undefined
                ? `${fmt(meta.lines)} · ${lib.infoChars}: ${fmt(meta.chars)}`
                : fmt(meta.lines)
              : '',
          muted: meta.lines === undefined,
        },
        {
          label: lib.infoWords,
          value: meta.words !== undefined ? fmt(meta.words) : '—',
          title:
            meta.words !== undefined
              ? meta.chars !== undefined
                ? `${fmt(meta.words)} · ${lib.infoChars}: ${fmt(meta.chars)}`
                : fmt(meta.words)
              : '',
          muted: meta.words === undefined,
        },
      ];
    }

    return html`
      <div class="info-metrics">
        ${tiles.map(
          (tile) => html`
            <div class="info-metric" title="${tile.title}">
              <span class="info-metric-val ${tile.muted ? 'is-muted-placeholder' : ''}">${tile.value}</span>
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

    const formatValue =
      meta && meta.kind === 'file'
        ? [meta.encoding, meta.mime].filter(Boolean).join(' · ')
        : meta?.isSymlink
          ? lib.infoTypeSymlink
          : meta
            ? desc?.typeLabel ?? ''
            : '';
    const formatLabel = meta?.kind === 'file'
      ? (meta.mime ? lib.infoMime : lib.infoEncoding)
      : lib.infoType;
    const accessKnown = Boolean(meta && (meta.readonly !== undefined || meta.permissions));
    const accessValue = accessKnown
      ? `${meta!.readonly ? lib.infoReadOnly : lib.infoReadWrite}${meta!.permissions ? ` (${meta!.permissions})` : ''}`
      : '—';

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
            <span class="info-subtitle" title="${desc?.typeLabel ?? ''}">
              ${desc ? desc.typeLabel : '—'}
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
                  ${iconInfo(16)}
                  <span>${lib.infoEmpty}</span>
                </div>
              `
            : html`
                ${this.renderMetrics(meta)}

                <div class="info-dates">
                  <div class="info-meta-item">
                    <span class="info-meta-lbl">${lib.infoModified}</span>
                    <span class="info-meta-val is-mono ${meta.mtimeMs ? '' : 'is-muted-placeholder'}">
                      ${this.formatTimestamp(meta.mtimeMs)}
                    </span>
                  </div>
                  <div class="info-meta-item">
                    <span class="info-meta-lbl">${lib.infoCreated}</span>
                    <span class="info-meta-val is-mono ${meta.birthtimeMs ? '' : 'is-muted-placeholder'}">
                      ${this.formatTimestamp(meta.birthtimeMs)}
                    </span>
                  </div>
                </div>

                <div class="info-attrs">
                  <div class="info-attr-row">
                    <span class="info-attr-lbl">${formatLabel}</span>
                    <span
                      class="info-attr-val ${formatValue ? '' : 'is-muted-placeholder'}"
                      title="${formatValue}"
                    >
                      ${formatValue || '—'}
                    </span>
                  </div>
                  <div class="info-attr-row">
                    <span class="info-attr-lbl">${lib.infoPermissions}</span>
                    <span
                      class="info-attr-val ${accessKnown ? '' : 'is-muted-placeholder'}"
                      title="${accessKnown ? accessValue : ''}"
                    >
                      ${accessValue}
                    </span>
                  </div>
                </div>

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
