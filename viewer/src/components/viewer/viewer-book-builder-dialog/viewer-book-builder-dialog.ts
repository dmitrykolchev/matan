import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import {
  fetchAiStatus,
  listBookMarkdown,
  readFile,
  saveBookImage,
  streamAiChat,
  writeFile,
  type AiChatStream,
} from '../../../domain/api';
import {
  EMPTY_AI_SERVER_STATUS,
  getAiReadiness,
  resolveEffectiveAiConfig,
  type AiServerStatus,
} from '../../../domain/ai';
import {
  CHAPTER_STATUS_ORDER,
  buildChapterElaborationPrompts,
  buildOutlineAiPrompts,
  cloneBookPlan,
  computeBookPlanStats,
  emptyBookPlan,
  getChapterPlan,
  loadBookPlan,
  makePlanId,
  mergeGeneratedOutline,
  parseChapterElaboration,
  parseGeneratedOutline,
  saveBookPlan,
  setChapterPlan,
  type BookGenre,
  type BookPlan,
  type ChapterWritingStatus,
  type GeneratedOutline,
  type OutlineFocus,
} from '../../../domain/book-plan';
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
  iconPenTool,
  iconPlus,
  iconRefreshCw,
  iconSparkles,
  iconSquare,
  iconTrash,
  iconUpload,
  iconX,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-checkbox/app-checkbox';
import '../../common/app-input/app-input';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import styles from './viewer-book-builder-dialog.css';

export type BookBuilderTab = 'toc' | 'meta' | 'plan' | 'wizard';

export interface BookStructureSavedDetail {
  toc: Toc;
  meta: BookMeta;
  plan: BookPlan;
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
  @property({ type: String }) bookKey = '';
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Object }) toc: Toc | null = null;
  @property({ type: Object }) meta: BookMeta = emptyMeta();
  @property({ type: Object }) bookPlan: BookPlan | null = null;
  @property({ type: String }) contentsFile = 'contents.md';
  @property({ type: String }) tocFile = 'toc.yaml';
  @property({ type: String }) activeTab: BookBuilderTab = 'toc';

  @state() private currentLang = store.customization.language;
  @state() private parts: TocPart[] = [];
  @state() private metaDraft: BookMeta = emptyMeta();
  @state() private planDraft: BookPlan = emptyBookPlan();
  @state() private authorsText = '';
  @state() private categoriesText = '';
  @state() private tagsText = '';
  @state() private coverPreviewUrl = '';
  @state() private existingFiles: Set<string> = new Set();
  @state() private allBookMdFiles: string[] = [];
  @state() private expandedChapters: Set<TocChapter> = new Set();
  @state() private expandedBriefs: Set<string> = new Set();
  @state() private syncContents = true;
  @state() private showYamlPreview = false;
  @state() private existingContentsMd = '';
  @state() private scanning = false;
  @state() private busy = false;
  @state() private status = '';
  @state() private statusKind: 'info' | 'ok' | 'error' = 'info';

  // AI Outline Wizard & elaboration state
  @state() private aiStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  @state() private wizardIdea = '';
  @state() private wizardPartsCount = 2;
  @state() private wizardChaptersCount = 6;
  @state() private wizardFocus: OutlineFocus = 'balanced';
  @state() private wizardIncludeGlossary = true;
  @state() private wizardStreaming = false;
  @state() private wizardRawOutput = '';
  @state() private wizardOutline: GeneratedOutline | null = null;
  @state() private elaboratingFile = '';

  private activeWizardStream: AiChatStream | null = null;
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
    this.activeWizardStream?.cancel();
    this.activeWizardStream = null;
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
    this.expandedBriefs = new Set();
    this.showYamlPreview = false;
    this.syncContents = true;
    this.status = '';
    this.statusKind = 'info';
    this.wizardRawOutput = '';
    this.wizardOutline = null;
    this.elaboratingFile = '';
    this.planDraft = this.bookPlan
      ? cloneBookPlan(this.bookPlan)
      : await loadBookPlan(this.bookKey, this.webLibrary);
    if (!this.wizardIdea.trim()) {
      this.wizardIdea = this.metaDraft.description || this.planDraft.concept.goal || '';
    }
    this.coverPreviewUrl =
      this.rootPath && this.meta.cover
        ? await coverUrl(this.rootPath, this.meta.cover)
        : '';

    const [mdList, contentsRes, aiSt] = await Promise.all([
      listBookMarkdown().catch(() => [] as string[]),
      readFile(this.contentsFile).catch(() => ({ ok: false, content: '' })),
      fetchAiStatus().catch(() => ({ ...EMPTY_AI_SERVER_STATUS })),
    ]);
    this.aiStatus = aiSt;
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

      await saveBookPlan(this.bookKey, this.planDraft, this.webLibrary);

      this.dispatchEvent(
        new CustomEvent<BookStructureSavedDetail>('book-structure-saved', {
          detail: {
            toc,
            meta,
            plan: cloneBookPlan(this.planDraft),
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

                                ${cleanFile
                                  ? html`
                                      <span class="status-chip is-${getChapterPlan(this.planDraft, cleanFile).status}">
                                        ${this.statusLabel(getChapterPlan(this.planDraft, cleanFile).status)}
                                      </span>
                                      ${getChapterPlan(this.planDraft, cleanFile).summary.trim()
                                        ? html`<span class="summary-pill">${this.t.studio.chapterSummaryBadge}</span>`
                                        : ''}
                                    `
                                  : ''}

                                <div class="chapter-sub-actions">
                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    ?disabled="${!cleanFile}"
                                    @click="${() => this.toggleChapterBrief(cleanFile)}"
                                  >
                                    <span slot="start">${iconPenTool(12)}</span>
                                    <span>${this.t.studio.chapterBriefToggle}</span>
                                  </app-button>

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

                              ${cleanFile && this.expandedBriefs.has(cleanFile)
                                ? this.renderChapterBriefDrawer(pIdx, cIdx, ch, cleanFile)
                                : ''}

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

  private statusLabel(st: ChapterWritingStatus): string {
    const s = this.t.studio;
    switch (st) {
      case 'plan':
        return s.statusPlan;
      case 'draft':
        return s.statusDraft;
      case 'revision':
        return s.statusRevision;
      case 'done':
        return s.statusDone;
      default:
        return s.statusIdea;
    }
  }

  private toggleChapterBrief(file: string) {
    if (!file) return;
    const next = new Set(this.expandedBriefs);
    if (next.has(file)) next.delete(file);
    else next.add(file);
    this.expandedBriefs = next;
  }

  private updateChapterPlanField(file: string, patch: Partial<ReturnType<typeof getChapterPlan>>) {
    this.planDraft = setChapterPlan(this.planDraft, file, patch);
  }

  private updateChapterSectionBullets(file: string, sectionTitle: string, bulletsText: string) {
    const current = getChapterPlan(this.planDraft, file);
    const key = headingSlug(sectionTitle) || sectionTitle;
    const bullets = bulletsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const idx = current.sections.findIndex((s) => s.title === sectionTitle || s.key === key);
    const nextSections =
      idx >= 0
        ? current.sections.map((s, i) => (i === idx ? { ...s, title: sectionTitle, bullets } : s))
        : [...current.sections, { key, title: sectionTitle, bullets, status: 'plan' as const }];
    this.planDraft = setChapterPlan(this.planDraft, file, { sections: nextSections });
  }

  private async elaborateChapterWithAi(pIdx: number, cIdx: number, ch: TocChapter, cleanFile: string) {
    const s = this.t.studio;
    const aiCfg = store.getAiConfig();
    const readiness = getAiReadiness(aiCfg, this.aiStatus);
    if (readiness !== 'ready') {
      this.setStatus(s.aiNotConfigured, 'error');
      return;
    }
    const eff = resolveEffectiveAiConfig(aiCfg, this.aiStatus);
    const chPlan = getChapterPlan(this.planDraft, cleanFile);
    const prompts = buildChapterElaborationPrompts({
      language: this.currentLang,
      bookTitle: this.metaDraft.title || this.toc?.title || '',
      chapterTitle: ch.label,
      chapterGoal: chPlan.goal,
      existingSections: ch.sections.map((sec) => ({
        title: sec.label,
        bullets: chPlan.sections.find((ps) => ps.title === sec.label)?.bullets ?? [],
      })),
      plan: this.planDraft,
      toc: { title: this.metaDraft.title || '', parts: this.parts },
    });

    this.elaboratingFile = cleanFile;
    this.setStatus(s.elaboratingChapter, 'info');
    try {
      const stream = streamAiChat({
        baseUrl: eff.baseUrl,
        model: eff.model,
        temperature: Math.min(eff.temperature, 0.7),
        maxTokens: Math.max(eff.maxTokens || 2048, 2048),
        reasoningEffort: eff.reasoningEffort,
        messages: [
          { role: 'system', content: prompts.system },
          { role: 'user', content: prompts.user },
        ],
        onDelta: () => undefined,
      });
      const res = await stream.result;
      if (!res.ok || !res.content) {
        this.setStatus(res.message || s.elaborateFailed, 'error');
        return;
      }
      const parsed = parseChapterElaboration(res.content);
      if (!parsed) {
        this.setStatus(s.elaborateFailed, 'error');
        return;
      }
      const nextTocSections: TocSection[] = parsed.sections.map((sec) => {
        const number = sectionNumberFromLabel(sec.title);
        return {
          number,
          title: number === null ? sec.title : null,
          label: sec.title,
          anchor: headingSlug(sec.title) || null,
        };
      });
      if (nextTocSections.length > 0) {
        this.updateChapter(pIdx, cIdx, { sections: nextTocSections });
      }
      this.planDraft = setChapterPlan(this.planDraft, cleanFile, {
        status: chPlan.status === 'idea' ? 'plan' : chPlan.status,
        goal: parsed.goal || chPlan.goal,
        targetWords: parsed.targetWords || chPlan.targetWords,
        sections: parsed.sections.map((sec) => ({
          key: headingSlug(sec.title) || makePlanId('sec'),
          title: sec.title,
          bullets: sec.bullets,
          status: 'plan' as const,
        })),
      });
      this.setStatus(s.elaborateApplied.replace('{n}', String(parsed.sections.length)), 'ok');
    } finally {
      this.elaboratingFile = '';
    }
  }

  private renderChapterBriefDrawer(pIdx: number, cIdx: number, ch: TocChapter, cleanFile: string) {
    const s = this.t.studio;
    const chPlan = getChapterPlan(this.planDraft, cleanFile);
    const isElaborating = this.elaboratingFile === cleanFile;

    return html`
      <div class="brief-drawer">
        <div class="brief-head-row">
          <label class="field-label">
            <span>${s.chapterStatusLabel}</span>
            <app-select
              size="sm"
              .options="${CHAPTER_STATUS_ORDER.map((st) => ({
                value: st,
                label: this.statusLabel(st),
              }))}"
              .value="${chPlan.status}"
              @change="${(e: CustomEvent<SelectChangeDetail>) =>
                this.updateChapterPlanField(cleanFile, {
                  status: e.detail.value as ChapterWritingStatus,
                })}"
            ></app-select>
          </label>
          <label class="field-label">
            <span>${s.chapterTargetWords}</span>
            <input
              type="number"
              class="text-input"
              min="100"
              step="100"
              .value="${String(chPlan.targetWords || 1500)}"
              @input="${(e: InputEvent) =>
                this.updateChapterPlanField(cleanFile, {
                  targetWords: Math.max(0, Number((e.target as HTMLInputElement).value) || 0),
                })}"
            />
          </label>
          <div>
            <app-button
              size="xs"
              variant="secondary"
              ?disabled="${isElaborating || Boolean(this.elaboratingFile)}"
              @click="${() => void this.elaborateChapterWithAi(pIdx, cIdx, ch, cleanFile)}"
            >
              <span slot="start">${iconSparkles(12)}</span>
              <span>${isElaborating ? s.elaboratingChapter : s.elaborateChapterBtn}</span>
            </app-button>
          </div>
        </div>

        <label class="field-label">
          <span>${s.chapterGoalLabel}</span>
          <textarea
            class="textarea"
            rows="2"
            placeholder="${s.chapterGoalPlaceholder}"
            .value="${chPlan.goal}"
            @input="${(e: InputEvent) =>
              this.updateChapterPlanField(cleanFile, {
                goal: (e.target as HTMLTextAreaElement).value,
              })}"
          ></textarea>
        </label>

        ${ch.sections.length > 0
          ? html`
              <div class="brief-section-list">
                <span class="field-label">${s.chapterBulletsLabel}</span>
                ${ch.sections.map((sec) => {
                  const matched = chPlan.sections.find(
                    (ps) => ps.title === sec.label || (sec.anchor && ps.key === sec.anchor)
                  );
                  return html`
                    <div class="brief-sec-card">
                      <span class="brief-sec-title">${sec.label}</span>
                      <textarea
                        class="textarea"
                        rows="2"
                        placeholder="${s.chapterBulletsPlaceholder}"
                        .value="${(matched?.bullets ?? []).join('\n')}"
                        @input="${(e: InputEvent) =>
                          this.updateChapterSectionBullets(
                            cleanFile,
                            sec.label,
                            (e.target as HTMLTextAreaElement).value
                          )}"
                      ></textarea>
                    </div>
                  `;
                })}
              </div>
            `
          : ''}

        <label class="field-label">
          <span>${s.chapterSummaryLabel}</span>
          <textarea
            class="textarea"
            rows="2"
            .value="${chPlan.summary}"
            @input="${(e: InputEvent) =>
              this.updateChapterPlanField(cleanFile, {
                summary: (e.target as HTMLTextAreaElement).value,
                summaryUpdatedAt: Date.now(),
              })}"
          ></textarea>
        </label>
      </div>
    `;
  }

  private renderPlanTab() {
    const s = this.t.studio;
    const stats = computeBookPlanStats({ title: this.metaDraft.title || '', parts: this.parts }, this.planDraft);
    const doneCount = stats.byStatus.done;

    return html`
      <div class="plan-scroller">
        <div class="plan-card">
          <div class="plan-card-head">
            <h4 class="plan-card-title">${s.progressTitle}</h4>
          </div>
          <div class="progress-strip">
            <span class="progress-stat">
              ${s.progressChapters.replace('{done}', String(doneCount)).replace('{total}', String(stats.totalChapters))}
            </span>
            <span class="progress-stat">
              ${s.progressTargetWords.replace('{n}', String(stats.totalTargetWords))}
            </span>
            <span class="progress-stat">
              ${s.progressSummaries.replace('{n}', String(stats.summariesCount)).replace('{total}', String(stats.totalChapters))}
            </span>
            ${CHAPTER_STATUS_ORDER.map(
              (st) => html`<span class="status-chip is-${st}">${this.statusLabel(st)}: ${stats.byStatus[st]}</span>`
            )}
          </div>
        </div>

        <div class="plan-card">
          <h4 class="plan-card-title">${s.conceptTitle}</h4>
          <div class="row-2">
            <label class="field-label">
              <span>${s.genreLabel}</span>
              <app-select
                size="sm"
                .options="${[
                  { value: 'textbook', label: s.genreTextbook },
                  { value: 'lectures', label: s.genreLectures },
                  { value: 'nonfiction', label: s.genreNonfiction },
                  { value: 'reference', label: s.genreReference },
                  { value: 'fiction', label: s.genreFiction },
                  { value: 'other', label: s.genreOther },
                ]}"
                .value="${this.planDraft.concept.genre}"
                @change="${(e: CustomEvent<SelectChangeDetail>) =>
                  (this.planDraft = {
                    ...this.planDraft,
                    concept: {
                      ...this.planDraft.concept,
                      genre: e.detail.value as BookGenre,
                    },
                  })}"
              ></app-select>
            </label>
            <label class="field-label">
              <span>${s.targetTotalWordsLabel}</span>
              <input
                type="number"
                class="text-input"
                min="0"
                step="500"
                .value="${String(this.planDraft.concept.targetTotalWords || 0)}"
                @input="${(e: InputEvent) =>
                  (this.planDraft = {
                    ...this.planDraft,
                    concept: {
                      ...this.planDraft.concept,
                      targetTotalWords: Math.max(0, Number((e.target as HTMLInputElement).value) || 0),
                    },
                  })}"
              />
            </label>
          </div>
          <label class="field-label">
            <span>${s.audienceLabel}</span>
            <input
              type="text"
              class="text-input"
              placeholder="${s.audiencePlaceholder}"
              .value="${this.planDraft.concept.audience}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  concept: { ...this.planDraft.concept, audience: (e.target as HTMLInputElement).value },
                })}"
            />
          </label>
          <label class="field-label">
            <span>${s.bookGoalLabel}</span>
            <textarea
              class="textarea"
              rows="2"
              placeholder="${s.bookGoalPlaceholder}"
              .value="${this.planDraft.concept.goal}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  concept: { ...this.planDraft.concept, goal: (e.target as HTMLTextAreaElement).value },
                })}"
            ></textarea>
          </label>
        </div>

        <div class="plan-card">
          <h4 class="plan-card-title">${s.styleTitle}</h4>
          <label class="field-label">
            <span>${s.toneLabel}</span>
            <input
              type="text"
              class="text-input"
              placeholder="${s.tonePlaceholder}"
              .value="${this.planDraft.style.tone}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  style: { ...this.planDraft.style, tone: (e.target as HTMLInputElement).value },
                })}"
            />
          </label>
          <label class="field-label">
            <span>${s.rulesLabel}</span>
            <textarea
              class="textarea"
              rows="2"
              placeholder="${s.rulesPlaceholder}"
              .value="${this.planDraft.style.rules}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  style: { ...this.planDraft.style, rules: (e.target as HTMLTextAreaElement).value },
                })}"
            ></textarea>
          </label>
          <label class="field-label">
            <span>${s.avoidLabel}</span>
            <input
              type="text"
              class="text-input"
              placeholder="${s.avoidPlaceholder}"
              .value="${this.planDraft.style.avoid}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  style: { ...this.planDraft.style, avoid: (e.target as HTMLInputElement).value },
                })}"
            />
          </label>
          <label class="field-label">
            <span>${s.sampleLabel}</span>
            <textarea
              class="textarea"
              rows="2"
              placeholder="${s.samplePlaceholder}"
              .value="${this.planDraft.style.sample}"
              @input="${(e: InputEvent) =>
                (this.planDraft = {
                  ...this.planDraft,
                  style: { ...this.planDraft.style, sample: (e.target as HTMLTextAreaElement).value },
                })}"
            ></textarea>
          </label>
        </div>

        <div class="plan-card">
          <div class="plan-card-head">
            <div>
              <h4 class="plan-card-title">${s.glossaryTitle}</h4>
              <p class="plan-card-desc">${s.glossaryDesc}</p>
            </div>
            <app-button
              size="xs"
              variant="secondary"
              @click="${() =>
                (this.planDraft = {
                  ...this.planDraft,
                  glossary: [
                    ...this.planDraft.glossary,
                    { id: makePlanId('term'), term: '', symbol: '', definition: '' },
                  ],
                })}"
            >
              <span slot="start">${iconPlus(12)}</span>
              <span>${s.glossaryAdd}</span>
            </app-button>
          </div>
          ${this.planDraft.glossary.length === 0
            ? html`<p class="empty-hint">${s.glossaryEmpty}</p>`
            : html`
                <div class="entry-list">
                  ${this.planDraft.glossary.map(
                    (g, idx) => html`
                      <div class="glossary-row">
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.glossaryTerm}"
                          .value="${g.term}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              glossary: this.planDraft.glossary.map((item, k) =>
                                k === idx ? { ...item, term: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.glossarySymbol}"
                          .value="${g.symbol ?? ''}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              glossary: this.planDraft.glossary.map((item, k) =>
                                k === idx ? { ...item, symbol: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.glossaryDefinition}"
                          .value="${g.definition}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              glossary: this.planDraft.glossary.map((item, k) =>
                                k === idx ? { ...item, definition: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <app-button
                          size="xs"
                          variant="ghost"
                          @click="${() =>
                            (this.planDraft = {
                              ...this.planDraft,
                              glossary: this.planDraft.glossary.filter((_, k) => k !== idx),
                            })}"
                        >
                          <span slot="start">${iconTrash(12)}</span>
                        </app-button>
                      </div>
                    `
                  )}
                </div>
              `}
        </div>

        <div class="plan-card">
          <div class="plan-card-head">
            <div>
              <h4 class="plan-card-title">${s.entitiesTitle}</h4>
              <p class="plan-card-desc">${s.entitiesDesc}</p>
            </div>
            <app-button
              size="xs"
              variant="secondary"
              @click="${() =>
                (this.planDraft = {
                  ...this.planDraft,
                  entities: [
                    ...this.planDraft.entities,
                    { id: makePlanId('ent'), name: '', role: '', description: '' },
                  ],
                })}"
            >
              <span slot="start">${iconPlus(12)}</span>
              <span>${s.entitiesAdd}</span>
            </app-button>
          </div>
          ${this.planDraft.entities.length === 0
            ? html`<p class="empty-hint">${s.entitiesEmpty}</p>`
            : html`
                <div class="entry-list">
                  ${this.planDraft.entities.map(
                    (ent, idx) => html`
                      <div class="entity-row">
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.entitiesName}"
                          .value="${ent.name}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              entities: this.planDraft.entities.map((item, k) =>
                                k === idx ? { ...item, name: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.entitiesRole}"
                          .value="${ent.role}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              entities: this.planDraft.entities.map((item, k) =>
                                k === idx ? { ...item, role: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <input
                          type="text"
                          class="text-input"
                          placeholder="${s.entitiesDescription}"
                          .value="${ent.description}"
                          @input="${(e: InputEvent) =>
                            (this.planDraft = {
                              ...this.planDraft,
                              entities: this.planDraft.entities.map((item, k) =>
                                k === idx ? { ...item, description: (e.target as HTMLInputElement).value } : item
                              ),
                            })}"
                        />
                        <app-button
                          size="xs"
                          variant="ghost"
                          @click="${() =>
                            (this.planDraft = {
                              ...this.planDraft,
                              entities: this.planDraft.entities.filter((_, k) => k !== idx),
                            })}"
                        >
                          <span slot="start">${iconTrash(12)}</span>
                        </app-button>
                      </div>
                    `
                  )}
                </div>
              `}
        </div>
      </div>
    `;
  }

  private async runOutlineWizard() {
    const s = this.t.studio;
    if (this.wizardStreaming || !this.wizardIdea.trim()) return;
    const aiCfg = store.getAiConfig();
    if (getAiReadiness(aiCfg, this.aiStatus) !== 'ready') {
      this.setStatus(s.aiNotConfigured, 'error');
      return;
    }
    const eff = resolveEffectiveAiConfig(aiCfg, this.aiStatus);
    const prompts = buildOutlineAiPrompts({
      language: this.currentLang,
      title: this.metaDraft.title || this.toc?.title || '',
      idea: this.wizardIdea,
      partsCount: this.wizardPartsCount,
      chaptersCount: this.wizardChaptersCount,
      focus: this.wizardFocus,
      includeGlossary: this.wizardIncludeGlossary,
      existingPlan: this.planDraft,
    });

    this.wizardStreaming = true;
    this.wizardRawOutput = '';
    this.wizardOutline = null;
    this.setStatus(s.wizardGenerating, 'info');

    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: Math.min(eff.temperature, 0.7),
      maxTokens: Math.max(eff.maxTokens || 4096, 4096),
      reasoningEffort: eff.reasoningEffort,
      messages: [
        { role: 'system', content: prompts.system },
        { role: 'user', content: prompts.user },
      ],
      onDelta: (chunk) => {
        this.wizardRawOutput += chunk;
      },
    });
    this.activeWizardStream = stream;
    try {
      const res = await stream.result;
      if (this.activeWizardStream !== stream) return;
      this.activeWizardStream = null;
      if (!res.ok) {
        if (res.code !== 'canceled') {
          this.setStatus(res.message || s.wizardParseError, 'error');
        }
        return;
      }
      const raw = res.content || this.wizardRawOutput;
      this.wizardRawOutput = raw;
      const parsed = parseGeneratedOutline(raw);
      if (!parsed) {
        this.setStatus(s.wizardParseError, 'error');
        return;
      }
      this.wizardOutline = parsed;
      this.setStatus('', 'info');
    } finally {
      this.wizardStreaming = false;
      this.activeWizardStream = null;
    }
  }

  private applyWizardOutline(mode: 'append' | 'replace-empty') {
    if (!this.wizardOutline) return;
    const merged = mergeGeneratedOutline(
      this.parts,
      this.planDraft,
      this.wizardOutline,
      mode,
      this.existingFiles
    );
    this.parts = merged.parts;
    this.planDraft = merged.plan;
    this.activeTab = 'toc';
    this.setStatus(
      this.t.studio.wizardApplied
        .replace('{c}', String(merged.addedChapters))
        .replace('{g}', String(merged.addedTerms)),
      'ok'
    );
  }

  private renderWizardTab() {
    const s = this.t.studio;
    const ready = getAiReadiness(store.getAiConfig(), this.aiStatus) === 'ready';
    const outline = this.wizardOutline;
    const partsCount = outline?.parts.filter((p) => p.include).length ?? 0;
    const chaptersCount =
      outline?.parts
        .filter((p) => p.include)
        .reduce((sum, p) => sum + p.chapters.filter((c) => c.include).length, 0) ?? 0;

    return html`
      <div class="wizard-scroller">
        ${!ready
          ? html`
              <div class="wizard-ai-banner">
                <span>${s.aiNotConfigured}</span>
                <app-button
                  size="xs"
                  variant="secondary"
                  @click="${() =>
                    this.dispatchEvent(new CustomEvent('open-ai-settings', { bubbles: true, composed: true }))}"
                >
                  ${s.openAiSettings}
                </app-button>
              </div>
            `
          : ''}

        <div class="plan-card">
          <div>
            <h4 class="plan-card-title">${s.wizardTitle}</h4>
            <p class="plan-card-desc">${s.wizardDesc}</p>
          </div>
          <label class="field-label">
            <span>${s.wizardIdeaLabel}</span>
            <textarea
              class="textarea"
              rows="3"
              placeholder="${s.wizardIdeaPlaceholder}"
              .value="${this.wizardIdea}"
              @input="${(e: InputEvent) => (this.wizardIdea = (e.target as HTMLTextAreaElement).value)}"
            ></textarea>
          </label>
          <div class="wizard-params">
            <label class="field-label">
              <span>${s.wizardPartsCount}</span>
              <input
                type="number"
                class="text-input"
                min="1"
                max="10"
                .value="${String(this.wizardPartsCount)}"
                @input="${(e: InputEvent) =>
                  (this.wizardPartsCount = Math.max(1, Math.min(10, Number((e.target as HTMLInputElement).value) || 2)))}"
              />
            </label>
            <label class="field-label">
              <span>${s.wizardChaptersCount}</span>
              <input
                type="number"
                class="text-input"
                min="1"
                max="30"
                .value="${String(this.wizardChaptersCount)}"
                @input="${(e: InputEvent) =>
                  (this.wizardChaptersCount = Math.max(1, Math.min(30, Number((e.target as HTMLInputElement).value) || 6)))}"
              />
            </label>
            <label class="field-label">
              <span>${s.wizardFocusLabel}</span>
              <app-select
                size="sm"
                .options="${[
                  { value: 'balanced', label: s.focusBalanced },
                  { value: 'theory', label: s.focusTheory },
                  { value: 'practice', label: s.focusPractice },
                  { value: 'narrative', label: s.focusNarrative },
                ]}"
                .value="${this.wizardFocus}"
                @change="${(e: CustomEvent<SelectChangeDetail>) =>
                  (this.wizardFocus = e.detail.value as OutlineFocus)}"
              ></app-select>
            </label>
          </div>

          <app-checkbox
            ?checked="${this.wizardIncludeGlossary}"
            label="${s.wizardIncludeGlossary}"
            @change="${(e: CustomEvent<CheckboxChangeDetail>) =>
              (this.wizardIncludeGlossary = e.detail.checked)}"
          ></app-checkbox>

          <div class="wizard-actions">
            ${this.wizardStreaming
              ? html`
                  <app-button
                    size="sm"
                    variant="secondary"
                    @click="${() => {
                      this.activeWizardStream?.cancel();
                      this.activeWizardStream = null;
                      this.wizardStreaming = false;
                    }}"
                  >
                    <span slot="start">${iconSquare(12)}</span>
                    <span>${s.wizardStopBtn}</span>
                  </app-button>
                `
              : html`
                  <app-button
                    size="sm"
                    variant="primary"
                    ?disabled="${!ready || !this.wizardIdea.trim()}"
                    @click="${() => void this.runOutlineWizard()}"
                  >
                    <span slot="start">${iconSparkles(13)}</span>
                    <span>${s.wizardGenerateBtn}</span>
                  </app-button>
                `}
          </div>
        </div>

        ${outline
          ? html`
              <div class="plan-card">
                <div class="plan-card-head">
                  <h4 class="plan-card-title">
                    ${s.wizardPreviewTitle
                      .replace('{p}', String(partsCount))
                      .replace('{c}', String(chaptersCount))}
                  </h4>
                  <div class="toolbar-group">
                    <app-button
                      size="xs"
                      variant="primary"
                      ?disabled="${chaptersCount === 0}"
                      @click="${() => this.applyWizardOutline('append')}"
                    >
                      ${s.wizardApplyAppend}
                    </app-button>
                    <app-button
                      size="xs"
                      variant="outline"
                      ?disabled="${chaptersCount === 0}"
                      @click="${() => this.applyWizardOutline('replace-empty')}"
                    >
                      ${s.wizardApplyReplaceEmpty}
                    </app-button>
                  </div>
                </div>

                ${outline.styleHint
                  ? html`<p class="plan-card-desc"><strong>${s.wizardStyleHintLabel}:</strong> ${outline.styleHint}</p>`
                  : ''}

                ${outline.parts.map(
                  (part, pIdx) => html`
                    <div class="wizard-preview-part">
                      <label class="wizard-part-head">
                        <input
                          type="checkbox"
                          .checked="${part.include}"
                          @change="${(e: Event) => {
                            const checked = (e.target as HTMLInputElement).checked;
                            this.wizardOutline = {
                              ...outline,
                              parts: outline.parts.map((p, i) => (i === pIdx ? { ...p, include: checked } : p)),
                            };
                          }}"
                        />
                        <span>${part.title}</span>
                      </label>
                      ${part.chapters.map(
                        (ch, cIdx) => html`
                          <div class="wizard-chapter-item">
                            <label class="wizard-ch-head">
                              <input
                                type="checkbox"
                                .checked="${ch.include}"
                                @change="${(e: Event) => {
                                  const checked = (e.target as HTMLInputElement).checked;
                                  this.wizardOutline = {
                                    ...outline,
                                    parts: outline.parts.map((p, i) =>
                                      i === pIdx
                                        ? {
                                            ...p,
                                            chapters: p.chapters.map((c, j) =>
                                              j === cIdx ? { ...c, include: checked } : c
                                            ),
                                          }
                                        : p
                                    ),
                                  };
                                }}"
                              />
                              <span>${ch.title}</span>
                            </label>
                            ${ch.goal ? html`<div class="wizard-ch-goal">${ch.goal}</div>` : ''}
                            ${ch.sections.length > 0
                              ? html`
                                  <ul class="wizard-sec-list">
                                    ${ch.sections.map((sec) => html`<li>${sec.title}</li>`)}
                                  </ul>
                                `
                              : ''}
                          </div>
                        `
                      )}
                    </div>
                  `
                )}

                ${outline.glossary.length > 0
                  ? html`
                      <div>
                        <p class="plan-card-desc">
                          ${s.wizardGlossaryPreview.replace('{n}', String(outline.glossary.length))}
                        </p>
                        <div class="wizard-glossary-grid">
                          ${outline.glossary.map(
                            (g, gIdx) => html`
                              <label class="wizard-term-chip">
                                <input
                                  type="checkbox"
                                  .checked="${g.include}"
                                  @change="${(e: Event) => {
                                    const checked = (e.target as HTMLInputElement).checked;
                                    this.wizardOutline = {
                                      ...outline,
                                      glossary: outline.glossary.map((item, k) =>
                                        k === gIdx ? { ...item, include: checked } : item
                                      ),
                                    };
                                  }}"
                                />
                                <span><strong>${g.term}</strong>${g.symbol ? ` (${g.symbol})` : ''}</span>
                              </label>
                            `
                          )}
                        </div>
                      </div>
                    `
                  : ''}
              </div>
            `
          : this.wizardStreaming || this.wizardRawOutput
            ? html`<pre class="wizard-raw-stream">${this.wizardRawOutput || s.wizardGenerating}</pre>`
            : ''}
      </div>
    `;
  }

  render() {
    const a = this.t.authoring;
    const s = this.t.studio;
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
              aria-selected="${this.activeTab === 'plan'}"
              class="tab-btn ${this.activeTab === 'plan' ? 'is-active' : ''}"
              @click="${() => (this.activeTab = 'plan')}"
            >
              ${s.tabPlan}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'wizard'}"
              class="tab-btn ${this.activeTab === 'wizard' ? 'is-active' : ''}"
              @click="${() => (this.activeTab = 'wizard')}"
            >
              ${s.tabWizard}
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

        ${this.activeTab === 'toc'
          ? this.renderTocTab()
          : this.activeTab === 'plan'
            ? this.renderPlanTab()
            : this.activeTab === 'wizard'
              ? this.renderWizardTab()
              : this.renderMetaTab()}
        <div
          class="status-line ${this.status ? `is-${this.statusKind}` : 'is-empty'}"
          role="status"
          aria-live="polite"
          title="${this.status || ''}"
        >${this.status || '\u00a0'}</div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-book-builder-dialog': ViewerBookBuilderDialog;
  }
}
