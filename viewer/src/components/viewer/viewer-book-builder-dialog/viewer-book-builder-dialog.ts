import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import {
  listBookMarkdown,
  readFile,
  saveBookImage,
  writeFile,
} from '../../../domain/api';
import { clearBookImageCache, coverUrl } from '../../../domain/book-images';
import { emptyMeta, serializeBookMeta, type BookMeta } from '../../../domain/book-meta';
import {
  headingSlug,
  type Toc,
  type TocChapter,
  type TocPart,
  type TocSection,
} from '../../../domain/toc';
import {
  chapterIdFromFile,
  sectionNumberFromLabel,
  tocToYaml,
} from '../../../domain/toc-yaml';
import {
  extractChapterSections,
  sanitizeChapterPath,
  starterChapterMarkdown,
  suggestChapterLabel,
  suggestNextChapterFile,
  suggestPartLabel,
  tocToContentsMd,
} from '../../../domain/book-authoring';
import type { CheckboxChangeDetail } from '../../common/app-checkbox/app-checkbox';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import {
  iconBookOpen,
  iconChevronDown,
  iconChevronUp,
  iconCode,
  iconImage,
  iconList,
  iconPlus,
  iconRefreshCw,
  iconTrash,
  iconUpload,
  iconX,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-checkbox/app-checkbox';
import '../../common/app-input/app-input';
import styles from './viewer-book-builder-dialog.css';

export interface BookStructureSavedDetail {
  toc: Toc;
  meta: BookMeta;
  contentsUpdated: boolean;
  createdFiles: string[];
}

export interface BookBuilderStateDetail {
  canSave: boolean;
  busy: boolean;
}

function cloneParts(parts: TocPart[]): TocPart[] {
  return parts.map((p) => ({
    label: p.label,
    chapters: p.chapters.map((c) => ({
      ...c,
      sections: c.sections.map((s) => ({ ...s })),
    })),
  }));
}

function moveItem<T>(arr: T[], index: number, delta: -1 | 1): T[] {
  const nextIdx = index + delta;
  if (nextIdx < 0 || nextIdx >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(index, 1);
  copy.splice(nextIdx, 0, item);
  return copy;
}

/**
 * «Студия книги» — visual editor for an open book's structure (`toc.yaml`,
 * `contents.md`, missing starter chapters) and `book.yaml` metadata + cover.
 */
@customElement('viewer-book-builder-dialog')
export class ViewerBookBuilderDialog extends LitElement {
  @property({ type: String }) rootPath = '';
  @property({ type: Object }) toc: Toc | null = null;
  @property({ type: Object }) meta: BookMeta = emptyMeta();
  @property({ type: String }) contentsFile = 'contents.md';
  @property({ type: String }) tocFile = 'toc.yaml';
  @property({ type: String }) activeTab: 'toc' | 'meta' = 'toc';

  @state() private currentLang = store.customization.language;
  @state() private parts: TocPart[] = [];
  @state() private metaDraft: BookMeta = emptyMeta();
  @state() private authorsText = '';
  @state() private categoriesText = '';
  @state() private tagsText = '';
  @state() private coverPreviewUrl = '';
  @state() private existingFiles: Set<string> = new Set();
  @state() private allBookMdFiles: string[] = [];
  @state() private expandedChapters: Set<TocChapter> = new Set();
  @state() private syncContents = true;
  @state() private showYamlPreview = false;
  @state() private existingContentsMd = '';
  @state() private scanning = false;
  @state() private busy = false;
  @state() private status = '';
  @state() private statusKind: 'info' | 'ok' | 'error' = 'info';

  private coverInputRef = createRef<HTMLInputElement>();
  private unsubscribe?: () => void;
  private lastEmittedState = '';

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    if (this.parts.length === 0 && this.toc?.parts?.length) {
      this.parts = cloneParts(this.toc.parts);
    }
    if (!this.metaDraft.title && (this.meta.title || this.toc?.title)) {
      this.metaDraft = {
        ...this.meta,
        title: this.meta.title || this.toc?.title || '',
        authors: [...this.meta.authors],
        categories: [...this.meta.categories],
        tags: [...this.meta.tags],
      };
      this.authorsText = this.meta.authors.join(', ');
      this.categoriesText = this.meta.categories.join(', ');
      this.tagsText = this.meta.tags.join(', ');
    }
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  protected updated() {
    this.emitDialogState();
  }

  private get t() {
    return getTranslation(this.currentLang);
  }

  public get canSave(): boolean {
    if (!this.rootPath.trim()) return false;
    return this.parts.some((p) =>
      p.chapters.some((c) => Boolean(sanitizeChapterPath(c.file)))
    );
  }

  private emitDialogState() {
    const canSave = this.canSave;
    const key = `${canSave}:${this.busy}`;
    if (key === this.lastEmittedState) return;
    this.lastEmittedState = key;
    this.dispatchEvent(
      new CustomEvent<BookBuilderStateDetail>('state-change', {
        detail: { canSave, busy: this.busy },
        bubbles: true,
        composed: true,
      })
    );
  }

  public async loadFromBook(): Promise<void> {
    this.parts = this.toc?.parts ? cloneParts(this.toc.parts) : [];
    const fallbackTitle = this.meta.title || this.toc?.title || '';
    this.metaDraft = {
      ...this.meta,
      title: fallbackTitle,
      authors: [...this.meta.authors],
      categories: [...this.meta.categories],
      tags: [...this.meta.tags],
    };
    this.authorsText = this.meta.authors.join(', ');
    this.categoriesText = this.meta.categories.join(', ');
    this.tagsText = this.meta.tags.join(', ');
    this.expandedChapters = new Set();
    this.showYamlPreview = false;
    this.syncContents = true;
    this.status = '';
    this.statusKind = 'info';
    this.coverPreviewUrl =
      this.rootPath && this.meta.cover
        ? await coverUrl(this.rootPath, this.meta.cover)
        : '';

    const [mdList, contentsRes] = await Promise.all([
      listBookMarkdown().catch(() => [] as string[]),
      readFile(this.contentsFile).catch(() => ({ ok: false, content: '' })),
    ]);
    this.allBookMdFiles = mdList;
    this.existingFiles = new Set(mdList);
    this.existingContentsMd = contentsRes.ok ? contentsRes.content ?? '' : '';

    // Verify chapter paths even if nested or not returned by listBookMarkdown
    const missingChecks = new Set<string>();
    for (const part of this.parts) {
      for (const ch of part.chapters) {
        const clean = sanitizeChapterPath(ch.file);
        if (clean && !this.existingFiles.has(clean)) {
          missingChecks.add(clean);
        }
      }
    }
    if (missingChecks.size > 0) {
      const checks = await Promise.all(
        Array.from(missingChecks).map(async (f) => ({
          file: f,
          res: await readFile(f).catch(() => ({ ok: false })),
        }))
      );
      const next = new Set(this.existingFiles);
      for (const item of checks) {
        if (item.res.ok) next.add(item.file);
      }
      this.existingFiles = next;
    }
  }

  private setStatus(msg: string, kind: 'info' | 'ok' | 'error' = 'info') {
    this.status = msg;
    this.statusKind = kind;
  }

  private unlistedMdFiles(): string[] {
    const used = new Set<string>();
    for (const part of this.parts) {
      for (const ch of part.chapters) {
        const clean = sanitizeChapterPath(ch.file);
        if (clean) used.add(clean);
      }
    }
    return this.allBookMdFiles.filter(
      (f) => f !== this.contentsFile && !used.has(f)
    );
  }

  private importUnlistedFiles() {
    const a = this.t.authoring;
    const unlisted = this.unlistedMdFiles();
    if (unlisted.length === 0) {
      this.setStatus(a.unlistedNone, 'info');
      return;
    }

    const addedChapters: TocChapter[] = unlisted.map((file, idx) => ({
      id: chapterIdFromFile(file),
      label: `${suggestChapterLabel(this.parts.reduce((s, p) => s + p.chapters.length, 0) + idx + 1, this.currentLang).split('.')[0]} — ${file.replace(/\.(md|markdown)$/i, '')}`,
      file,
      sections: [],
    }));

    if (this.parts.length === 0) {
      this.parts = [
        {
          label: suggestPartLabel(1, this.currentLang),
          chapters: addedChapters,
        },
      ];
    } else {
      const lastIdx = this.parts.length - 1;
      this.parts = this.parts.map((part, idx) =>
        idx === lastIdx
          ? { ...part, chapters: [...part.chapters, ...addedChapters] }
          : part
      );
    }
    this.setStatus(a.unlistedAdded.replace('{n}', String(addedChapters.length)), 'ok');
  }

  private async scanChapterHeadings(pIdx: number, cIdx: number) {
    const chapter = this.parts[pIdx]?.chapters[cIdx];
    if (!chapter) return;
    const clean = sanitizeChapterPath(chapter.file);
    if (!clean) return;
    this.scanning = true;
    try {
      const res = await readFile(clean);
      if (!res.ok) {
        this.setStatus(this.t.viewer.fileMissing + `: ${clean}`, 'error');
        return;
      }
      const nextExisting = new Set(this.existingFiles);
      nextExisting.add(clean);
      this.existingFiles = nextExisting;
      const sections = extractChapterSections(res.content ?? '');
      this.updateChapter(pIdx, cIdx, { sections });
      const updatedChapter = this.parts[pIdx]?.chapters[cIdx];
      if (updatedChapter) {
        const nextExp = new Set(this.expandedChapters);
        nextExp.add(updatedChapter);
        this.expandedChapters = nextExp;
      }
      this.setStatus(this.t.authoring.scanDone.replace('{n}', '1'), 'ok');
    } finally {
      this.scanning = false;
    }
  }

  private async scanAllHeadings() {
    this.scanning = true;
    try {
      let updatedCount = 0;
      const nextParts = await Promise.all(
        this.parts.map(async (part) => ({
          ...part,
          chapters: await Promise.all(
            part.chapters.map(async (ch) => {
              const clean = sanitizeChapterPath(ch.file);
              if (!clean) return ch;
              const res = await readFile(clean).catch(() => ({ ok: false, content: '' }));
              if (!res.ok) return ch;
              updatedCount += 1;
              return {
                ...ch,
                sections: extractChapterSections(res.content ?? ''),
              };
            })
          ),
        }))
      );
      this.parts = nextParts;
      this.setStatus(
        this.t.authoring.scanDone.replace('{n}', String(updatedCount)),
        'ok'
      );
    } finally {
      this.scanning = false;
    }
  }

  private addPart() {
    const nextFile = suggestNextChapterFile(this.parts);
    const total = this.parts.reduce((sum, p) => sum + p.chapters.length, 0) + 1;
    this.parts = [
      ...this.parts,
      {
        label: suggestPartLabel(this.parts.length + 1, this.currentLang),
        chapters: [
          {
            id: chapterIdFromFile(nextFile),
            label: suggestChapterLabel(total, this.currentLang),
            file: nextFile,
            sections: [],
          },
        ],
      },
    ];
  }

  private movePart(pIdx: number, delta: -1 | 1) {
    this.parts = moveItem(this.parts, pIdx, delta);
  }

  private removePart(pIdx: number) {
    this.parts = this.parts.filter((_, idx) => idx !== pIdx);
  }

  private updatePartLabel(pIdx: number, label: string) {
    this.parts = this.parts.map((p, idx) => (idx === pIdx ? { ...p, label } : p));
  }

  private addChapter(pIdx: number) {
    const nextFile = suggestNextChapterFile(this.parts);
    const total = this.parts.reduce((sum, p) => sum + p.chapters.length, 0) + 1;
    const ch: TocChapter = {
      id: chapterIdFromFile(nextFile),
      label: suggestChapterLabel(total, this.currentLang),
      file: nextFile,
      sections: [],
    };
    this.parts = this.parts.map((p, idx) =>
      idx === pIdx ? { ...p, chapters: [...p.chapters, ch] } : p
    );
  }

  private moveChapter(pIdx: number, cIdx: number, delta: -1 | 1) {
    this.parts = this.parts.map((p, idx) =>
      idx === pIdx ? { ...p, chapters: moveItem(p.chapters, cIdx, delta) } : p
    );
  }

  private removeChapter(pIdx: number, cIdx: number) {
    this.parts = this.parts.map((p, idx) =>
      idx === pIdx
        ? { ...p, chapters: p.chapters.filter((_, j) => j !== cIdx) }
        : p
    );
  }

  private updateChapter(pIdx: number, cIdx: number, patch: Partial<TocChapter>) {
    this.parts = this.parts.map((p, idx) =>
      idx === pIdx
        ? {
            ...p,
            chapters: p.chapters.map((ch, j) => (j === cIdx ? { ...ch, ...patch } : ch)),
          }
        : p
    );
  }

  private toggleChapterSections(ch: TocChapter) {
    const next = new Set(this.expandedChapters);
    if (next.has(ch)) next.delete(ch);
    else next.add(ch);
    this.expandedChapters = next;
  }

  private addSection(pIdx: number, cIdx: number) {
    const ch = this.parts[pIdx]?.chapters[cIdx];
    if (!ch) return;
    const nextNum = `${cIdx + 1}.${ch.sections.length + 1}`;
    const label =
      this.currentLang === 'en'
        ? `${nextNum}. New section`
        : `${nextNum}. Новый раздел`;
    const newSec: TocSection = {
      number: nextNum,
      title: null,
      label,
      anchor: headingSlug(label),
    };
    this.updateChapter(pIdx, cIdx, { sections: [...ch.sections, newSec] });
    const updatedCh = this.parts[pIdx]?.chapters[cIdx];
    if (updatedCh) {
      const nextExp = new Set(this.expandedChapters);
      nextExp.add(updatedCh);
      this.expandedChapters = nextExp;
    }
  }

  private moveSection(pIdx: number, cIdx: number, sIdx: number, delta: -1 | 1) {
    const ch = this.parts[pIdx]?.chapters[cIdx];
    if (!ch) return;
    this.updateChapter(pIdx, cIdx, { sections: moveItem(ch.sections, sIdx, delta) });
  }

  private removeSection(pIdx: number, cIdx: number, sIdx: number) {
    const ch = this.parts[pIdx]?.chapters[cIdx];
    if (!ch) return;
    this.updateChapter(pIdx, cIdx, {
      sections: ch.sections.filter((_, k) => k !== sIdx),
    });
  }

  private updateSection(
    pIdx: number,
    cIdx: number,
    sIdx: number,
    patch: { label?: string; anchor?: string }
  ) {
    const ch = this.parts[pIdx]?.chapters[cIdx];
    if (!ch) return;
    const nextSections = ch.sections.map((sec, k) => {
      if (k !== sIdx) return sec;
      const label = patch.label !== undefined ? patch.label : sec.label;
      const number = sectionNumberFromLabel(label);
      const prevAutoSlug = headingSlug(sec.label);
      const anchor =
        patch.anchor !== undefined
          ? patch.anchor.trim() || null
          : !sec.anchor || sec.anchor === prevAutoSlug
            ? headingSlug(label) || null
            : sec.anchor;
      return {
        number,
        title: number === null && label.trim() ? label : null,
        label,
        anchor,
      };
    });
    this.updateChapter(pIdx, cIdx, { sections: nextSections });
  }

  private async handleCoverPick(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    const base64 = btoa(binary);
    const res = await saveBookImage(file.name, base64);
    if (!res.ok || !res.path) {
      this.setStatus(res.message || this.t.authoring.structureSaveFailed, 'error');
      return;
    }
    clearBookImageCache(this.rootPath);
    this.metaDraft = { ...this.metaDraft, cover: res.path };
    this.coverPreviewUrl = await coverUrl(this.rootPath, res.path);
  }

  private buildNormalizedTocAndMeta(): { toc: Toc; meta: BookMeta } | null {
    const a = this.t.authoring;
    for (const part of this.parts) {
      for (const ch of part.chapters) {
        if (!sanitizeChapterPath(ch.file)) {
          this.setStatus(a.validationInvalidFile, 'error');
          return null;
        }
      }
    }

    const normalizedParts: TocPart[] = this.parts
      .map((part) => ({
        label:
          part.label.trim() ||
          (this.currentLang === 'en' ? 'Part' : 'Часть'),
        chapters: part.chapters
          .map((ch) => {
            const file = sanitizeChapterPath(ch.file);
            return {
              id: chapterIdFromFile(file),
              label: ch.label.trim() || file,
              file,
              sections: ch.sections
                .filter((s) => Boolean(s.label.trim()))
                .map((s) => {
                  const label = s.label.trim();
                  const number = sectionNumberFromLabel(label);
                  return {
                    number,
                    title: number === null ? label : null,
                    label,
                    anchor: (s.anchor ?? '').trim() || headingSlug(label) || null,
                  };
                }),
            };
          })
          .filter((ch) => Boolean(ch.file)),
      }))
      .filter((part) => part.chapters.length > 0 || part.label.trim() !== '');

    const hasAnyChapter = normalizedParts.some((p) => p.chapters.length > 0);
    if (!hasAnyChapter) {
      this.setStatus(a.validationNoChapters, 'error');
      return null;
    }

    const authors = this.authorsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const categories = this.categoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const tags = this.tagsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const normalizedMeta: BookMeta = {
      ...this.metaDraft,
      title: this.metaDraft.title.trim(),
      subtitle: this.metaDraft.subtitle.trim(),
      authors,
      categories,
      tags,
      edition: this.metaDraft.edition.trim(),
      description: this.metaDraft.description.trim(),
      language: this.metaDraft.language.trim(),
      license: this.metaDraft.license.trim(),
      version: this.metaDraft.version.trim(),
      cover: this.metaDraft.cover.trim(),
      updated: new Date().toISOString().slice(0, 10),
    };

    const tocTitle = normalizedMeta.title || this.toc?.title || '';
    return {
      toc: { title: tocTitle, parts: normalizedParts },
      meta: normalizedMeta,
    };
  }

  public async saveAll(): Promise<void> {
    if (this.busy) return;
    const built = this.buildNormalizedTocAndMeta();
    if (!built) return;

    this.busy = true;
    this.status = '';
    const createdFiles: string[] = [];

    try {
      const { toc, meta } = built;
      const metaYaml = serializeBookMeta(meta);
      const tocYaml = tocToYaml(toc);

      const writes: Promise<{ ok: boolean }>[] = [
        writeFile('book.yaml', metaYaml),
        writeFile(this.tocFile, tocYaml),
      ];
      if (this.syncContents) {
        const contentsMd = tocToContentsMd(
          toc,
          meta,
          this.existingContentsMd,
          this.currentLang
        );
        writes.push(writeFile(this.contentsFile, contentsMd));
      }

      const results = await Promise.all(writes);
      if (results.some((r) => !r.ok)) {
        this.setStatus(this.t.authoring.structureSaveFailed, 'error');
        return;
      }

      const seen = new Set<string>();
      for (const part of toc.parts) {
        for (const ch of part.chapters) {
          if (seen.has(ch.file)) continue;
          seen.add(ch.file);
          if (!this.existingFiles.has(ch.file)) {
            const existsCheck = await readFile(ch.file).catch(() => ({ ok: false }));
            if (!existsCheck.ok) {
              const md = starterChapterMarkdown(ch, this.currentLang);
              const w = await writeFile(ch.file, md);
              if (w.ok) {
                createdFiles.push(ch.file);
                const next = new Set(this.existingFiles);
                next.add(ch.file);
                this.existingFiles = next;
              }
            }
          }
        }
      }

      this.dispatchEvent(
        new CustomEvent<BookStructureSavedDetail>('book-structure-saved', {
          detail: {
            toc,
            meta,
            contentsUpdated: this.syncContents,
            createdFiles,
          },
          bubbles: true,
          composed: true,
        })
      );
    } catch {
      this.setStatus(this.t.authoring.structureSaveFailed, 'error');
    } finally {
      this.busy = false;
    }
  }

  private renderTocTab() {
    const a = this.t.authoring;
    const unlistedCount = this.unlistedMdFiles().length;
    const previewYaml = this.showYamlPreview
      ? tocToYaml({
          title: this.metaDraft.title || this.toc?.title || '',
          parts: this.parts,
        })
      : '';

    return html`
      <div class="toc-toolbar">
        <div class="toolbar-group">
          <app-button size="xs" variant="secondary" @click="${() => this.addPart()}">
            <span slot="start">${iconPlus(13)}</span>
            <span>${a.addPart}</span>
          </app-button>
          <app-button
            size="xs"
            variant="outline"
            ?disabled="${this.scanning || this.parts.length === 0}"
            @click="${() => void this.scanAllHeadings()}"
          >
            <span slot="start">${iconRefreshCw(13)}</span>
            <span>${a.scanAllHeadings}</span>
          </app-button>
          <app-button
            size="xs"
            variant="outline"
            ?disabled="${unlistedCount === 0}"
            @click="${() => this.importUnlistedFiles()}"
          >
            <span slot="start">${iconList(13)}</span>
            <span>${a.importUnlisted.replace('{n}', String(unlistedCount))}</span>
          </app-button>
        </div>

        <app-button
          size="xs"
          variant="ghost"
          @click="${() => (this.showYamlPreview = !this.showYamlPreview)}"
        >
          <span slot="start">${iconCode(13)}</span>
          <span>${this.showYamlPreview ? a.hideYamlPreview : a.showYamlPreview}</span>
        </app-button>
      </div>

      <div class="parts-scroller">
        ${this.parts.length === 0
          ? html`<p class="empty-hint">${a.noPartsYet}</p>`
          : this.parts.map(
              (part, pIdx) => html`
                <div class="part-card">
                  <div class="part-header">
                    <div class="reorder-pair">
                      <app-button
                        size="xs"
                        variant="ghost"
                        aria-label="${a.moveUp}"
                        title="${a.moveUp}"
                        ?disabled="${pIdx === 0}"
                        @click="${() => this.movePart(pIdx, -1)}"
                      >
                        <span slot="start">${iconChevronUp(13)}</span>
                      </app-button>
                      <app-button
                        size="xs"
                        variant="ghost"
                        aria-label="${a.moveDown}"
                        title="${a.moveDown}"
                        ?disabled="${pIdx === this.parts.length - 1}"
                        @click="${() => this.movePart(pIdx, 1)}"
                      >
                        <span slot="start">${iconChevronDown(13)}</span>
                      </app-button>
                    </div>

                    <input
                      type="text"
                      class="text-input is-part"
                      .value="${part.label}"
                      placeholder="${a.partLabelPlaceholder}"
                      aria-label="${a.partLabelPlaceholder}"
                      @input="${(e: InputEvent) =>
                        this.updatePartLabel(pIdx, (e.target as HTMLInputElement).value)}"
                    />

                    <app-button size="xs" variant="outline" @click="${() => this.addChapter(pIdx)}">
                      <span slot="start">${iconPlus(13)}</span>
                      <span>${a.addChapter}</span>
                    </app-button>

                    <app-button
                      size="xs"
                      variant="ghost"
                      aria-label="${a.deletePart}"
                      title="${a.deletePart}"
                      @click="${() => this.removePart(pIdx)}"
                    >
                      <span slot="start">${iconTrash(13)}</span>
                    </app-button>
                  </div>

                  <div class="chapters-stack">
                    ${part.chapters.length === 0
                      ? html`<p class="empty-hint">${a.noChaptersYet}</p>`
                      : part.chapters.map((ch, cIdx) => {
                          const cleanFile = sanitizeChapterPath(ch.file);
                          const fileExists = Boolean(cleanFile && this.existingFiles.has(cleanFile));
                          const expanded = this.expandedChapters.has(ch);

                          return html`
                            <div class="chapter-block">
                              <div class="chapter-row">
                                <div class="reorder-pair">
                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    aria-label="${a.moveUp}"
                                    title="${a.moveUp}"
                                    ?disabled="${cIdx === 0}"
                                    @click="${() => this.moveChapter(pIdx, cIdx, -1)}"
                                  >
                                    <span slot="start">${iconChevronUp(13)}</span>
                                  </app-button>
                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    aria-label="${a.moveDown}"
                                    title="${a.moveDown}"
                                    ?disabled="${cIdx === part.chapters.length - 1}"
                                    @click="${() => this.moveChapter(pIdx, cIdx, 1)}"
                                  >
                                    <span slot="start">${iconChevronDown(13)}</span>
                                  </app-button>
                                </div>

                                <input
                                  type="text"
                                  class="text-input"
                                  .value="${ch.label}"
                                  placeholder="${a.chapterLabelPlaceholder}"
                                  aria-label="${a.chapterLabelPlaceholder}"
                                  @input="${(e: InputEvent) =>
                                    this.updateChapter(pIdx, cIdx, {
                                      label: (e.target as HTMLInputElement).value,
                                    })}"
                                />

                                <input
                                  type="text"
                                  class="text-input is-file"
                                  .value="${ch.file}"
                                  placeholder="${a.chapterFilePlaceholder}"
                                  aria-label="${a.chapterFilePlaceholder}"
                                  @input="${(e: InputEvent) =>
                                    this.updateChapter(pIdx, cIdx, {
                                      file: (e.target as HTMLInputElement).value,
                                    })}"
                                  @blur="${(e: FocusEvent) => {
                                    const normalized = sanitizeChapterPath(
                                      (e.target as HTMLInputElement).value
                                    );
                                    if (normalized && normalized !== ch.file) {
                                      this.updateChapter(pIdx, cIdx, { file: normalized });
                                    }
                                  }}"
                                />

                                <app-button
                                  size="xs"
                                  variant="ghost"
                                  aria-label="${a.deleteChapter}"
                                  title="${a.deleteChapter}"
                                  @click="${() => this.removeChapter(pIdx, cIdx)}"
                                >
                                  <span slot="start">${iconX(13)}</span>
                                </app-button>
                              </div>

                              <div class="chapter-subrow">
                                <span
                                  class="file-state ${!cleanFile ? 'is-invalid' : fileExists ? 'is-existing' : 'is-new'}"
                                >
                                  <span class="file-state-dot" aria-hidden="true"></span>
                                  <span>${!cleanFile ? a.validationInvalidFile : fileExists ? a.fileExists : a.fileWillCreate}</span>
                                </span>

                                <div class="chapter-sub-actions">
                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    title="${a.toggleSections}"
                                    @click="${() => this.toggleChapterSections(ch)}"
                                  >
                                    <span slot="start">${expanded ? iconChevronUp(12) : iconChevronDown(12)}</span>
                                    <span>${a.sectionsCount.replace('{n}', String(ch.sections.length))}</span>
                                  </app-button>

                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    ?disabled="${!fileExists || this.scanning}"
                                    title="${a.scanChapterHeadings}"
                                    @click="${() => void this.scanChapterHeadings(pIdx, cIdx)}"
                                  >
                                    <span slot="start">${iconRefreshCw(12)}</span>
                                    <span>${a.scanChapterHeadings}</span>
                                  </app-button>

                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    ?disabled="${!fileExists}"
                                    @click="${() =>
                                      this.dispatchEvent(
                                        new CustomEvent<{ file: string }>('open-chapter', {
                                          detail: { file: cleanFile },
                                          bubbles: true,
                                          composed: true,
                                        })
                                      )}"
                                  >
                                    <span slot="start">${iconBookOpen(12)}</span>
                                    <span>${a.openChapter}</span>
                                  </app-button>
                                </div>
                              </div>

                              ${expanded
                                ? html`
                                    <div class="sections-drawer">
                                      ${ch.sections.length === 0
                                        ? html`<p class="empty-hint">${a.noSectionsYet}</p>`
                                        : ch.sections.map(
                                            (sec, sIdx) => html`
                                              <div class="section-row">
                                                <div class="reorder-pair">
                                                  <app-button
                                                    size="xs"
                                                    variant="ghost"
                                                    aria-label="${a.moveUp}"
                                                    ?disabled="${sIdx === 0}"
                                                    @click="${() =>
                                                      this.moveSection(pIdx, cIdx, sIdx, -1)}"
                                                  >
                                                    <span slot="start">${iconChevronUp(12)}</span>
                                                  </app-button>
                                                  <app-button
                                                    size="xs"
                                                    variant="ghost"
                                                    aria-label="${a.moveDown}"
                                                    ?disabled="${sIdx === ch.sections.length - 1}"
                                                    @click="${() =>
                                                      this.moveSection(pIdx, cIdx, sIdx, 1)}"
                                                  >
                                                    <span slot="start">${iconChevronDown(12)}</span>
                                                  </app-button>
                                                </div>
                                                <input
                                                  type="text"
                                                  class="text-input"
                                                  .value="${sec.label}"
                                                  placeholder="${a.sectionLabelPlaceholder}"
                                                  aria-label="${a.sectionLabelPlaceholder}"
                                                  @input="${(e: InputEvent) =>
                                                    this.updateSection(pIdx, cIdx, sIdx, {
                                                      label: (e.target as HTMLInputElement).value,
                                                    })}"
                                                />
                                                <input
                                                  type="text"
                                                  class="text-input is-anchor"
                                                  .value="${sec.anchor ?? ''}"
                                                  placeholder="${a.sectionAnchorPlaceholder}"
                                                  aria-label="${a.sectionAnchorPlaceholder}"
                                                  @input="${(e: InputEvent) =>
                                                    this.updateSection(pIdx, cIdx, sIdx, {
                                                      anchor: (e.target as HTMLInputElement).value,
                                                    })}"
                                                />
                                                <app-button
                                                  size="xs"
                                                  variant="ghost"
                                                  aria-label="${a.deleteSection}"
                                                  title="${a.deleteSection}"
                                                  @click="${() => this.removeSection(pIdx, cIdx, sIdx)}"
                                                >
                                                  <span slot="start">${iconX(12)}</span>
                                                </app-button>
                                              </div>
                                            `
                                          )}
                                      <div>
                                        <app-button
                                          size="xs"
                                          variant="ghost"
                                          @click="${() => this.addSection(pIdx, cIdx)}"
                                        >
                                          <span slot="start">${iconPlus(12)}</span>
                                          <span>${a.addSection}</span>
                                        </app-button>
                                      </div>
                                    </div>
                                  `
                                : ''}
                            </div>
                          `;
                        })}
                  </div>
                </div>
              `
            )}
      </div>

      ${this.showYamlPreview
        ? html`<pre class="yaml-preview">${previewYaml || '# toc.yaml'}</pre>`
        : ''}

      <div class="toc-footer-options">
        <app-checkbox
          ?checked="${this.syncContents}"
          label="${a.syncContentsMd}"
          @change="${(e: CustomEvent<CheckboxChangeDetail>) =>
            (this.syncContents = e.detail.checked)}"
        ></app-checkbox>
      </div>
    `;
  }

  private renderMetaTab() {
    const a = this.t.authoring;
    const l = this.t.library;
    const monogram = (this.metaDraft.title.trim() || 'M').slice(0, 1).toUpperCase();

    return html`
      <div class="meta-layout">
        <div class="meta-fields">
          <app-input
            label="${l.metaTitleLabel}"
            .value="${this.metaDraft.title}"
            @input="${(e: CustomEvent<InputChangeDetail>) =>
              (this.metaDraft = { ...this.metaDraft, title: e.detail.value })}"
          ></app-input>
          <app-input
            label="${l.metaSubtitle}"
            .value="${this.metaDraft.subtitle}"
            @input="${(e: CustomEvent<InputChangeDetail>) =>
              (this.metaDraft = { ...this.metaDraft, subtitle: e.detail.value })}"
          ></app-input>
          <app-input
            label="${l.metaAuthors}"
            placeholder="${l.metaAuthorsHint}"
            .value="${this.authorsText}"
            @input="${(e: CustomEvent<InputChangeDetail>) =>
              (this.authorsText = e.detail.value)}"
          ></app-input>
          <div class="row-2">
            <app-input
              label="${l.metaCategories}"
              placeholder="${l.metaListHint}"
              .value="${this.categoriesText}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.categoriesText = e.detail.value)}"
            ></app-input>
            <app-input
              label="${l.metaTags}"
              placeholder="${l.metaListHint}"
              .value="${this.tagsText}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.tagsText = e.detail.value)}"
            ></app-input>
          </div>
          <div class="row-2">
            <app-input
              label="${l.metaEdition}"
              .value="${this.metaDraft.edition}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.metaDraft = { ...this.metaDraft, edition: e.detail.value })}"
            ></app-input>
            <app-input
              label="${l.metaLanguage}"
              placeholder="ru / en"
              .value="${this.metaDraft.language}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.metaDraft = { ...this.metaDraft, language: e.detail.value })}"
            ></app-input>
          </div>
          <div class="row-2">
            <app-input
              label="${l.metaVersion}"
              .value="${this.metaDraft.version}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.metaDraft = { ...this.metaDraft, version: e.detail.value })}"
            ></app-input>
            <app-input
              label="${l.metaLicense}"
              .value="${this.metaDraft.license}"
              @input="${(e: CustomEvent<InputChangeDetail>) =>
                (this.metaDraft = { ...this.metaDraft, license: e.detail.value })}"
            ></app-input>
          </div>
          <app-input
            label="${l.metaCover}"
            placeholder="images/cover.png"
            .value="${this.metaDraft.cover}"
            @input="${(e: CustomEvent<InputChangeDetail>) =>
              (this.metaDraft = { ...this.metaDraft, cover: e.detail.value })}"
          ></app-input>
          <label class="field-label">
            <span>${l.metaDescription}</span>
            <textarea
              class="textarea"
              rows="3"
              .value="${this.metaDraft.description}"
              @input="${(e: InputEvent) => {
                this.metaDraft = {
                  ...this.metaDraft,
                  description: (e.target as HTMLTextAreaElement).value,
                };
              }}"
            ></textarea>
          </label>
        </div>

        <div class="cover-column">
          <span class="field-label">${a.coverLabel}</span>
          <div
            class="cover-box ${this.coverPreviewUrl ? 'has-image' : ''}"
            style="${this.coverPreviewUrl ? `background-image: url(${this.coverPreviewUrl})` : ''}"
          >
            ${this.coverPreviewUrl
              ? ''
              : html`
                  <span class="cover-monogram">${monogram}</span>
                  <span class="cover-hint">${a.coverNone}</span>
                `}
          </div>
          <input
            ${ref(this.coverInputRef)}
            type="file"
            accept="image/*"
            hidden
            @change="${(e: Event) => void this.handleCoverPick(e)}"
          />
          <div class="cover-actions">
            <app-button
              size="xs"
              variant="outline"
              @click="${() => this.coverInputRef.value?.click()}"
            >
              <span slot="start">${this.coverPreviewUrl ? iconImage(13) : iconUpload(13)}</span>
              <span>${a.coverChoose}</span>
            </app-button>
            ${this.metaDraft.cover || this.coverPreviewUrl
              ? html`
                  <app-button
                    size="xs"
                    variant="ghost"
                    aria-label="${a.coverRemove}"
                    title="${a.coverRemove}"
                    @click="${() => {
                      this.coverPreviewUrl = '';
                      this.metaDraft = { ...this.metaDraft, cover: '' };
                    }}"
                  >
                    <span slot="start">${iconX(13)}</span>
                  </app-button>
                `
              : ''}
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const a = this.t.authoring;
    return html`
      <div class="studio">
        <div class="studio-tabs">
          <div class="tab-strip" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'toc'}"
              class="tab-btn ${this.activeTab === 'toc' ? 'is-active' : ''}"
              @click="${() => (this.activeTab = 'toc')}"
            >
              ${a.tabToc}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'meta'}"
              class="tab-btn ${this.activeTab === 'meta' ? 'is-active' : ''}"
              @click="${() => (this.activeTab = 'meta')}"
            >
              ${a.tabMeta}
            </button>
          </div>
        </div>

        ${this.activeTab === 'toc' ? this.renderTocTab() : this.renderMetaTab()}
        ${this.status
          ? html`<div class="status-line is-${this.statusKind}" role="status">${this.status}</div>`
          : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-book-builder-dialog': ViewerBookBuilderDialog;
  }
}
