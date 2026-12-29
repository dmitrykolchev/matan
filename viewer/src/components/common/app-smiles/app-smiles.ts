import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import {
  applySmilesThemeToSvg,
  buildSmilesExportFilename,
  buildSmilesThemePalette,
  composeSmilesExportSvg,
  loadOpenChemLib,
  parseChemistryBlock,
  resetOpenChemLibLoader,
  toOpenChemLibSvgOptions,
  type ChemistryFormat,
  type OclMolecule,
  type OpenChemLibModule,
  type SmilesDrawOptions,
  type SmilesEntry,
  type SmilesThemePalette,
} from '../../../domain/smiles';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import type { SupportedLang } from '../../../types';
import {
  iconCheck,
  iconCode,
  iconCopy,
  iconDownload,
  iconFlask,
  iconMaximize,
  iconMinimize,
  iconRotateCcw,
  iconSettings,
  iconX,
  iconZoomIn,
  iconZoomOut,
} from '../icons';
import styles from './app-smiles.css';

export interface SmilesExpandDetail {
  spec: string;
  title: string;
  format?: ChemistryFormat;
  drawOptions?: SmilesDrawOptions;
}

interface RenderedMolecule {
  entry: SmilesEntry;
  svg: string;
  width: number;
  height: number;
  formula: string;
  error: string;
}

type LoaderStatus = 'idle' | 'loading' | 'ready' | 'error';

const DEFAULT_MOL_WIDTH = 320;
const DEFAULT_MOL_HEIGHT = 240;
let nextSmilesInstanceSeq = 1;

function areDrawOptionsEqual(a: SmilesDrawOptions, b: SmilesDrawOptions): boolean {
  for (const key of Object.keys(a) as Array<keyof SmilesDrawOptions>) {
    if (key === 'textScale') {
      if (Math.abs(a.textScale - b.textScale) >= 0.001) return false;
    } else if (a[key] !== b[key]) {
      return false;
    }
  }
  return true;
}

@customElement('app-smiles')
export class AppSmiles extends LitElement {
  static styles = styles;

  @property({ type: String }) spec = '';
  @property({ type: String }) format: ChemistryFormat = 'smiles';
  @property({ attribute: false }) initialOptions: Partial<SmilesDrawOptions> | null = null;
  @property({ type: Boolean, reflect: true }) expanded = false;
  @property({ type: Boolean, reflect: true }) bare = false;

  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private themeKey = '';
  @state() private loaderStatus: LoaderStatus = 'idle';
  @state() private loadError = '';
  @state() private entries: SmilesEntry[] = [];
  @state() private molecules: RenderedMolecule[] = [];
  @state() private zoom = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private dragging = false;
  @state() private showSource = false;
  @state() private showOptions = false;
  @state() private drawOptions: SmilesDrawOptions = store.getChemistryDrawOptions();
  @state() private copied = false;
  @state() private stageWidth = 0;
  @state() private stageHeight = 0;

  private readonly instanceId = nextSmilesInstanceSeq++;
  private hasLocalOptions = false;
  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
  private userAdjustedZoom = false;
  private stageRef = createRef<HTMLDivElement>();
  private optionsBtnRef = createRef<HTMLButtonElement>();
  private optionsPopoverRef = createRef<HTMLDivElement>();
  private observedStage: HTMLElement | null = null;
  private stageObserver: ResizeObserver | null = null;
  private oclMod: OpenChemLibModule | null = null;
  private molCache = new Map<string, { mol: OclMolecule; formula: string } | { error: string }>();
  private renderToken = 0;
  private dragState: {
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
  } | null = null;

  private handleOutsidePointerDown = (e: PointerEvent) => {
    if (!this.showOptions) return;
    const path = e.composedPath();
    if (!path.includes(this)) {
      this.showOptions = false;
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.showOptions) {
      e.stopPropagation();
      this.showOptions = false;
    }
  };

  private handleViewportChange = (e: Event) => {
    if (!this.showOptions) return;
    const popover = this.optionsPopoverRef.value;
    if (e.type === 'scroll' && popover && e.target === popover) return;
    this.positionOptionsPopover();
  };

  private computeThemeKey(): string {
    const c = store.getEffectiveBaseColors();
    const isDark = store.isDarkFamily();
    return `${store.customization.theme}:${isDark ? 'd' : 'l'}:${c.bgCanvas}:${c.bgSurface}:${c.textPrimary}:${c.textSecondary}:${c.textMuted}:${c.accentPrimary}:${c.borderSubtle}`;
  }

  connectedCallback() {
    super.connectedCallback();
    this.themeKey = this.computeThemeKey();
    if (!this.hasLocalOptions && !this.initialOptions) {
      this.drawOptions = store.getChemistryDrawOptions();
    }
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      const nextThemeKey = this.computeThemeKey();
      if (nextThemeKey !== this.themeKey) {
        this.themeKey = nextThemeKey;
      }
      if (!this.hasLocalOptions && !this.initialOptions) {
        const nextDefaults = store.getChemistryDrawOptions();
        if (!areDrawOptionsEqual(this.drawOptions, nextDefaults)) {
          this.drawOptions = nextDefaults;
        }
      }
    });
    document.addEventListener('pointerdown', this.handleOutsidePointerDown);
    document.addEventListener('keydown', this.handleKeyDown);
    document.addEventListener('scroll', this.handleViewportChange, true);
    window.addEventListener('resize', this.handleViewportChange);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.renderToken++;
    this.unsubscribeStore?.();
    this.disconnectStageObserver();
    this.stopOptionsTracking();
    document.removeEventListener('pointerdown', this.handleOutsidePointerDown);
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('scroll', this.handleViewportChange, true);
    window.removeEventListener('resize', this.handleViewportChange);
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  private disconnectStageObserver() {
    this.stageObserver?.disconnect();
    this.stageObserver = null;
    this.observedStage = null;
  }

  private attachStageObserver() {
    const stageEl = this.stageRef.value ?? null;
    if (stageEl === this.observedStage) return;
    this.disconnectStageObserver();
    if (!stageEl || typeof ResizeObserver === 'undefined') return;
    this.observedStage = stageEl;
    // the initial metrics arrive through the ResizeObserver callback, which runs
    // outside the Lit update cycle; a synchronous updateStageMetrics here would
    // set reactive state after the update completed (change-in-update warning)
    this.stageObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        this.updateStageMetrics(entry.contentRect.width, entry.contentRect.height);
      }
    });
    this.stageObserver.observe(stageEl);
  }

  private updateStageMetrics(width: number, height: number) {
    if (width <= 0 && height <= 0) return;
    const changed = Math.abs(width - this.stageWidth) > 2 || Math.abs(height - this.stageHeight) > 2;
    if (!changed) return;
    this.stageWidth = width;
    this.stageHeight = height;
    if (!this.userAdjustedZoom && this.molecules.some((m) => Boolean(m.svg))) {
      this.zoom = this.computeDefaultZoom();
      this.panX = 0;
      this.panY = 0;
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('initialOptions') && this.initialOptions) {
      this.hasLocalOptions = true;
      this.drawOptions = { ...store.getChemistryDrawOptions(), ...this.initialOptions };
    }

    const specChanged = changed.has('spec') || changed.has('format');
    const themeChanged = changed.has('themeKey');
    const optsChanged = changed.has('drawOptions');

    if (specChanged) {
      this.entries = parseChemistryBlock(this.spec, this.format);
      this.molCache.clear();
      this.userAdjustedZoom = false;
      this.panX = 0;
      this.panY = 0;
      this.showSource = false;
      void this.ensureAndRender();
    } else if ((themeChanged || optsChanged) && this.loaderStatus === 'ready' && this.oclMod) {
      this.redrawMolecules(this.oclMod, this.entries, false);
    } else if (changed.has('expanded')) {
      this.userAdjustedZoom = false;
      this.panX = 0;
      this.panY = 0;
      if (this.molecules.some((m) => Boolean(m.svg))) {
        this.zoom = this.computeDefaultZoom();
      }
    }
  }

  private positionOptionsPopover() {
    const popover = this.optionsPopoverRef.value;
    const btn = this.optionsBtnRef.value;
    if (!popover || !btn) return;

    const btnRect = btn.getBoundingClientRect();
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const vh = window.innerHeight || document.documentElement.clientHeight || 768;
    const margin = 10;
    const gap = 6;

    if (btnRect.bottom < 0 || btnRect.top > vh) {
      this.showOptions = false;
      return;
    }

    const width = Math.min(560, Math.max(220, vw - margin * 2));
    const right = Math.min(Math.max(margin, vw - btnRect.right), Math.max(margin, vw - margin - width));

    // cap the height at the viewport so no setting falls off-screen; the
    // scrollbar appears only when the content does not fit
    const maxH = Math.max(160, vh - margin * 2);
    const spaceBelow = vh - btnRect.bottom - gap - margin;
    const spaceAbove = btnRect.top - gap - margin;
    const contentH = popover.scrollHeight || 0;
    const needH = Math.min(contentH, maxH);
    const openAbove = spaceBelow < needH && spaceAbove > spaceBelow;

    const belowTop = btnRect.bottom + gap;
    const aboveTop = btnRect.top - gap - needH;
    const top = Math.min(Math.max(margin, openAbove ? aboveTop : belowTop), vh - margin - needH);

    popover.style.width = `${Math.round(width)}px`;
    popover.style.right = `${Math.round(right)}px`;
    popover.style.left = 'auto';
    popover.style.top = `${Math.round(top)}px`;
    popover.style.bottom = 'auto';
    popover.style.maxHeight = contentH > maxH ? `${Math.round(maxH)}px` : 'none';
    popover.style.overflowY = contentH > maxH ? 'auto' : 'hidden';
    popover.dataset.placement = openAbove ? 'top' : 'bottom';
  }

  // layout shifts (split-pane drag, async molecule SVGs) move the button
  // without firing scroll/resize, so the popover re-tracks it per frame
  private optionsTrackRaf = 0;

  private startOptionsTracking() {
    if (this.optionsTrackRaf) return;
    const tick = () => {
      if (!this.showOptions) {
        this.optionsTrackRaf = 0;
        return;
      }
      this.positionOptionsPopover();
      this.optionsTrackRaf = requestAnimationFrame(tick);
    };
    this.optionsTrackRaf = requestAnimationFrame(tick);
  }

  private stopOptionsTracking() {
    if (this.optionsTrackRaf) cancelAnimationFrame(this.optionsTrackRaf);
    this.optionsTrackRaf = 0;
  }

  protected updated(changed: Map<string, unknown>) {
    this.attachStageObserver();
    if (changed.has('showOptions')) {
      this.toggleAttribute('options-open', this.showOptions);
    }
    if (this.showOptions) {
      const popover = this.optionsPopoverRef.value as (HTMLDivElement & { showPopover?: () => void }) | undefined;
      if (popover) {
        if (typeof popover.showPopover === 'function') {
          try {
            if (!popover.matches(':popover-open')) {
              popover.showPopover();
            }
          } catch {
            // fallback to fixed positioning inside the document stacking context
          }
        }
        this.positionOptionsPopover();
      }
      this.startOptionsTracking();
    } else {
      this.stopOptionsTracking();
    }
  }

  private retryLoad() {
    resetOpenChemLibLoader();
    this.oclMod = null;
    this.loadError = '';
    this.loaderStatus = 'idle';
    void this.ensureAndRender();
  }

  private updateOption<K extends keyof SmilesDrawOptions>(key: K, value: SmilesDrawOptions[K]) {
    this.hasLocalOptions = true;
    const next: SmilesDrawOptions = { ...this.drawOptions, [key]: value };
    // inflateToMaxAVBL and inflateToHighResAVBL are mutually exclusive in OpenChemLib
    if (key === 'inflateToMaxAVBL' && value === true) {
      next.inflateToHighResAVBL = false;
    } else if (key === 'inflateToHighResAVBL' && value === true) {
      next.inflateToMaxAVBL = false;
    }
    this.drawOptions = next;
  }

  private resetDrawOptions() {
    this.hasLocalOptions = false;
    this.drawOptions = store.getChemistryDrawOptions();
  }

  private async ensureAndRender() {
    const token = ++this.renderToken;
    const currentEntries = this.entries;
    if (currentEntries.length === 0) {
      this.molecules = [];
      this.loaderStatus = 'ready';
      this.loadError = '';
      return;
    }

    if (this.oclMod) {
      this.loaderStatus = 'ready';
      this.loadError = '';
      this.redrawMolecules(this.oclMod, currentEntries, true);
      return;
    }

    this.loaderStatus = 'loading';
    this.loadError = '';
    try {
      const mod = await loadOpenChemLib();
      if (token !== this.renderToken || !this.isConnected) return;
      this.oclMod = mod;
      this.loaderStatus = 'ready';
      this.redrawMolecules(mod, this.entries, true);
    } catch (err) {
      if (token !== this.renderToken || !this.isConnected) return;
      this.loaderStatus = 'error';
      this.loadError = err instanceof Error ? err.message : String(err);
      this.molecules = [];
    }
  }

  private parseWithMod(
    mod: OpenChemLibModule,
    entry: SmilesEntry,
  ): { mol: OclMolecule; formula: string } | { error: string } {
    const entryFormat = entry.format ?? this.format;
    const cacheKey = `${entryFormat}:${entry.smiles}`;
    const cached = this.molCache.get(cacheKey);
    if (cached) return cached;

    let result: { mol: OclMolecule; formula: string } | { error: string };
    try {
      const mol =
        entryFormat === 'molfile'
          ? mod.Molecule.fromMolfile(entry.smiles)
          : mod.Molecule.fromSmiles(entry.smiles);
      let formula = '';
      try {
        formula = mol.getMolecularFormula()?.formula || '';
      } catch {
        formula = '';
      }
      result = { mol, formula };
    } catch (err) {
      result = { error: err instanceof Error ? err.message : String(err) };
    }
    this.molCache.set(cacheKey, result);
    return result;
  }

  private themePalette(): SmilesThemePalette {
    return buildSmilesThemePalette(store.getEffectiveBaseColors(), store.isDarkFamily(), true);
  }

  private renderOneMolecule(
    mod: OpenChemLibModule,
    entry: SmilesEntry,
    idx: number,
    palette: SmilesThemePalette,
    targetW: number,
    targetH: number,
  ): RenderedMolecule {
    const svgOptions = toOpenChemLibSvgOptions(this.drawOptions);
    const parsed = this.parseWithMod(mod, entry);
    if ('error' in parsed) {
      return { entry, svg: '', width: targetW, height: targetH, formula: '', error: parsed.error };
    }
    try {
      const rawSvg = parsed.mol.toSVG(targetW, targetH, `sm-${this.instanceId}-${idx}`, svgOptions);
      const themed = applySmilesThemeToSvg(rawSvg, palette);
      return {
        entry,
        svg: themed.svg,
        width: Math.max(80, themed.width),
        height: Math.max(60, themed.height),
        formula: parsed.formula,
        error: '',
      };
    } catch (err) {
      return {
        entry,
        svg: '',
        width: targetW,
        height: targetH,
        formula: '',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  private moleculeTargetSize(entries: readonly SmilesEntry[]): { w: number; h: number } {
    const single = entries.length === 1;
    return {
      w: single ? (this.expanded ? 520 : 380) : 260,
      h: single ? (this.expanded ? 380 : 280) : 200,
    };
  }

  private redrawMolecules(
    mod: OpenChemLibModule,
    entries: readonly SmilesEntry[],
    resetZoom: boolean,
  ) {
    const palette = this.themePalette();
    const { w, h } = this.moleculeTargetSize(entries);
    const rendered: RenderedMolecule[] = entries.map((entry, idx) =>
      this.renderOneMolecule(mod, entry, idx, palette, w, h),
    );

    this.molecules = rendered;
    if (resetZoom && !this.userAdjustedZoom && rendered.some((m) => Boolean(m.svg))) {
      this.zoom = this.computeDefaultZoom();
    }
  }

  private estimateContentSize(): { width: number; height: number } {
    const valid = this.molecules.filter((m) => Boolean(m.svg));
    if (valid.length === 0) return { width: DEFAULT_MOL_WIDTH, height: DEFAULT_MOL_HEIGHT };
    if (valid.length === 1) {
      const hasCaption = Boolean(valid[0].entry.title || (this.drawOptions.showFormula && valid[0].formula));
      return { width: valid[0].width + 24, height: valid[0].height + (hasCaption ? 48 : 24) };
    }
    const cols = Math.min(3, valid.length);
    const rows = Math.ceil(valid.length / cols);
    const cellW = Math.max(...valid.map((m) => m.width)) + 36;
    const cellH = Math.max(...valid.map((m) => m.height)) + 64;
    return { width: cols * cellW, height: rows * cellH };
  }

  private computeRawFitZoom(): number {
    const size = this.estimateContentSize();
    const pad = this.expanded ? 48 : 28;
    const availW = Math.max(240, (this.stageWidth || (this.expanded ? 1040 : 720)) - pad);
    const availH = Math.max(180, (this.stageHeight || (this.expanded ? 640 : 420)) - pad);
    return Math.min(availW / Math.max(1, size.width), availH / Math.max(1, size.height));
  }

  private computeDefaultZoom(): number {
    const rawFit = this.computeRawFitZoom();
    if (this.expanded) {
      return Math.min(1.8, Math.max(0.5, Math.round(rawFit * 100) / 100));
    }
    if (rawFit >= 1) return 1;
    return Math.min(1, Math.max(0.65, Math.round(rawFit * 100) / 100));
  }

  private fitView() {
    if (!this.molecules.some((m) => Boolean(m.svg))) return;
    const rawFit = this.computeRawFitZoom();
    const maxFit = this.expanded ? 2.2 : 1.4;
    this.userAdjustedZoom = true;
    this.zoom = Math.min(maxFit, Math.max(0.35, Math.round(rawFit * 100) / 100));
    this.panX = 0;
    this.panY = 0;
  }

  private resetView() {
    this.userAdjustedZoom = true;
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
  }

  private zoomBy(factor: number) {
    this.userAdjustedZoom = true;
    this.zoom = Math.min(4, Math.max(0.35, Math.round(this.zoom * factor * 100) / 100));
  }

  private async copySource() {
    try {
      await navigator.clipboard?.writeText(this.spec || '');
      this.copied = true;
      if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.copied = false;
        this.copyTimer = null;
      }, 1500);
    } catch {
      // ignore clipboard denial in restricted environments
    }
  }

  private downloadSvg() {
    const valid = this.molecules.filter((m) => Boolean(m.svg));
    if (valid.length === 0) return;
    const base = store.getEffectiveBaseColors();
    const xml = composeSmilesExportSvg(
      valid.map((m) => ({
        svg: m.svg,
        width: m.width,
        height: m.height,
        title: m.entry.title,
        formula: this.drawOptions.showFormula ? m.formula : '',
      })),
      {
        bgColor: base.bgCanvas,
        fgColor: base.textPrimary,
        mutedColor: base.textSecondary,
      },
    );
    if (!xml) return;

    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = buildSmilesExportFilename(this.entries);
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private requestExpand() {
    const t = getTranslation(this.currentLang).smiles;
    const title = this.entries.length === 1 && this.entries[0].title ? this.entries[0].title : t.title;
    this.dispatchEvent(
      new CustomEvent<SmilesExpandDetail>('smiles-expand', {
        detail: {
          spec: this.spec,
          title,
          format: this.format,
          drawOptions: { ...this.drawOptions },
        },
        bubbles: true,
        composed: true,
        cancelable: true,
      }),
    );
  }

  private requestClose() {
    this.dispatchEvent(
      new CustomEvent('smiles-close', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handlePointerDown(e: PointerEvent) {
    if (e.button !== 0 || this.showSource) return;
    const stage = e.currentTarget as HTMLElement;
    stage.setPointerCapture(e.pointerId);
    this.dragging = true;
    this.dragState = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: this.panX,
      startPanY: this.panY,
    };
  }

  private handlePointerMove(e: PointerEvent) {
    if (!this.dragState || e.pointerId !== this.dragState.pointerId) return;
    this.panX = this.dragState.startPanX + (e.clientX - this.dragState.startClientX);
    this.panY = this.dragState.startPanY + (e.clientY - this.dragState.startClientY);
  }

  private handlePointerUp(e: PointerEvent) {
    if (!this.dragState || e.pointerId !== this.dragState.pointerId) return;
    const stage = e.currentTarget as HTMLElement;
    if (stage.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    this.dragState = null;
    this.dragging = false;
  }

  private handleWheel(e: WheelEvent) {
    if (!this.expanded && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    this.zoomBy(e.deltaY > 0 ? 0.88 : 1.14);
  }

  private renderBoolOption(
    key: Exclude<keyof SmilesDrawOptions, 'textScale'>,
    label: string,
  ) {
    return html`
      <label class="smiles-opt-item" title="${label}">
        <input
          type="checkbox"
          data-opt="${key}"
          .checked="${this.drawOptions[key]}"
          @change="${(e: Event) =>
            this.updateOption(key, (e.target as HTMLInputElement).checked)}"
        />
        <span>${label}</span>
      </label>
    `;
  }

  private renderOptionsPopover(t: ReturnType<typeof getTranslation>['smiles']) {
    const opts = this.drawOptions;
    const isCustom = !areDrawOptionsEqual(opts, store.getChemistryDrawOptions());
    return html`
      <div
        ${ref(this.optionsPopoverRef)}
        class="smiles-options-popover"
        popover="manual"
        role="dialog"
        aria-label="${t.optionsTitle}"
        @pointerdown="${(e: Event) => e.stopPropagation()}"
      >
        <div class="smiles-options-head">
          <span class="smiles-options-title">${t.optionsTitle}</span>
          ${isCustom
            ? html`
                <button
                  type="button"
                  class="smiles-options-reset"
                  @click="${() => this.resetDrawOptions()}"
                >
                  ${t.optionsReset}
                </button>
              `
            : nothing}
        </div>

        <div class="smiles-options-section">
          <div class="smiles-options-group-label">${t.optionsGroupLayout}</div>
          <div class="smiles-options-grid">
            ${this.renderBoolOption('inflateToMaxAVBL', t.optInflateToMaxAVBL)}
            ${this.renderBoolOption('inflateToHighResAVBL', t.optInflateToHighResAVBL)}
            ${this.renderBoolOption('noTabus', t.optNoTabus)}
            ${this.renderBoolOption('showFormula', t.optShowFormula)}
          </div>
          <div class="smiles-opt-scale-row">
            <span>${t.optTextScale}</span>
            <input
              type="range"
              min="0.75"
              max="1.5"
              step="0.05"
              data-opt="textScale"
              aria-label="${t.optTextScale}"
              .value="${String(opts.textScale)}"
              @input="${(e: Event) =>
                this.updateOption('textScale', Number.parseFloat((e.target as HTMLInputElement).value))}"
            />
            <span class="smiles-opt-scale-val">${Math.round(opts.textScale * 100)}%</span>
          </div>
        </div>

        <div class="smiles-options-section">
          <div class="smiles-options-group-label">${t.optionsGroupChiralPos}</div>
          <div class="smiles-options-grid">
            ${this.renderBoolOption('chiralTextBelowMolecule', t.optChiralTextBelowMolecule)}
            ${this.renderBoolOption('chiralTextAboveMolecule', t.optChiralTextAboveMolecule)}
            ${this.renderBoolOption('chiralTextOnFrameTop', t.optChiralTextOnFrameTop)}
            ${this.renderBoolOption('chiralTextOnFrameBottom', t.optChiralTextOnFrameBottom)}
          </div>
        </div>

        <div class="smiles-options-section">
          <div class="smiles-options-group-label">${t.optionsGroupDetails}</div>
          <div class="smiles-options-grid">
            ${this.renderBoolOption('showAtomNumber', t.optShowAtomNumber)}
            ${this.renderBoolOption('showBondNumber', t.optShowBondNumber)}
            ${this.renderBoolOption('highlightQueryFeatures', t.optHighlightQueryFeatures)}
            ${this.renderBoolOption('showMapping', t.optShowMapping)}
          </div>
        </div>

        <div class="smiles-options-section">
          <div class="smiles-options-group-label">${t.optionsGroupStereo}</div>
          <div class="smiles-options-grid">
            ${this.renderBoolOption('suppressChiralText', t.optSuppressChiralText)}
            ${this.renderBoolOption('suppressCIPParity', t.optSuppressCIPParity)}
            ${this.renderBoolOption('suppressESR', t.optSuppressESR)}
            ${this.renderBoolOption('noStereoProblem', t.optNoStereoProblem)}
            ${this.renderBoolOption('showSymmetryAny', t.optShowSymmetryAny)}
            ${this.renderBoolOption('showSymmetrySimple', t.optShowSymmetrySimple)}
            ${this.renderBoolOption('showSymmetryStereoHeterotopicity', t.optShowSymmetryStereoHeterotopicity)}
          </div>
        </div>

        <div class="smiles-options-section">
          <div class="smiles-options-group-label">${t.optionsGroupStyle}</div>
          <div class="smiles-options-grid">
            ${this.renderBoolOption('noImplicitAtomLabelColors', t.optNoImplicitAtomLabelColors)}
            ${this.renderBoolOption('noColorOnESRAndCIP', t.optNoColorOnESRAndCIP)}
            ${this.renderBoolOption('noImplicitHydrogen', t.optNoImplicitHydrogen)}
            ${this.renderBoolOption('drawBondsInGray', t.optDrawBondsInGray)}
            ${this.renderBoolOption('noCarbonLabelWithCustomLabel', t.optNoCarbonLabelWithCustomLabel)}
            ${this.renderBoolOption('noAtomCustomLabels', t.optNoAtomCustomLabels)}
          </div>
        </div>
      </div>
    `;
  }

  private renderMoleculesGrid(single: boolean, t: ReturnType<typeof getTranslation>['smiles']) {
    return html`
      <div class="smiles-grid ${single ? 'is-single' : ''}">
        ${this.molecules.map((mol) =>
          mol.error
            ? html`
                <div class="smiles-mol-error" role="alert">
                  <strong>${mol.entry.title || `${t.lineLabel} ${mol.entry.line}`}</strong>
                  ${this.format === 'smiles'
                    ? html`<span class="smiles-mol-error-code">${mol.entry.smiles}</span>`
                    : nothing}
                  <span>${mol.error}</span>
                </div>
              `
            : html`
                <figure class="smiles-mol-tile" style="margin: 0;">
                  <div
                    class="smiles-mol-svg-wrap"
                    style="--sm-svg-w: ${mol.width}px; --sm-svg-h: ${mol.height}px;"
                    role="img"
                    aria-label="${mol.entry.title || mol.entry.smiles}"
                  >
                    ${unsafeHTML(mol.svg)}
                  </div>
                  ${mol.entry.title || (this.drawOptions.showFormula && mol.formula)
                    ? html`
                        <figcaption class="smiles-mol-caption">
                          ${mol.entry.title
                            ? html`<span class="smiles-mol-title" title="${mol.entry.title}">${mol.entry.title}</span>`
                            : nothing}
                          ${this.drawOptions.showFormula && mol.formula
                            ? html`<span class="smiles-mol-formula">${mol.formula}</span>`
                            : nothing}
                        </figcaption>
                      `
                    : nothing}
                </figure>
              `,
        )}
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.currentLang).smiles;
    const hasSvg = this.molecules.some((m) => Boolean(m.svg));
    const single = this.entries.length === 1;
    const formatBadge = this.format === 'molfile' ? 'Molfile' : 'SMILES';
    const headerTitle = single && this.entries[0].title ? this.entries[0].title : t.title;
    const metaLabel = single
      ? this.entries[0].title || this.format === 'molfile'
        ? formatBadge
        : ''
      : this.entries.length > 1
        ? t.countLabel.replace('{n}', String(this.entries.length))
        : '';
    const zoomPct = Math.round(this.zoom * 100);
    const parseErrors = this.molecules.filter((m) => Boolean(m.error));
    const defaultsRef = store.getChemistryDrawOptions();
    const hasCustomOpts = this.hasLocalOptions && !areDrawOptionsEqual(this.drawOptions, defaultsRef);

    if (this.bare && !this.expanded) {
      return html`
        <div
          class="smiles-bare"
          @dblclick="${() => {
            if (hasSvg) this.requestExpand();
          }}"
        >
          <div class="smiles-bare-actions" @dblclick="${(e: Event) => e.stopPropagation()}">
            <button
              ${ref(this.optionsBtnRef)}
              type="button"
              class="smiles-bare-btn smiles-options-btn ${this.showOptions ? 'is-active' : ''}"
              title="${t.optionsTitle}"
              aria-label="${t.optionsTitle}"
              aria-expanded="${this.showOptions ? 'true' : 'false'}"
              @click="${() => (this.showOptions = !this.showOptions)}"
            >
              ${iconSettings(13)}
            </button>
            <button
              type="button"
              class="smiles-bare-btn"
              title="${this.copied ? t.copiedSource : t.copySource}"
              aria-label="${this.copied ? t.copiedSource : t.copySource}"
              @click="${() => this.copySource()}"
            >
              ${this.copied ? iconCheck(13) : iconCopy(13)}
            </button>
            ${hasSvg
              ? html`
                  <button
                    type="button"
                    class="smiles-bare-btn smiles-expand-btn"
                    title="${t.expand}"
                    aria-label="${t.expand}"
                    @click="${() => this.requestExpand()}"
                  >
                    ${iconMaximize(13)}
                  </button>
                `
              : nothing}
          </div>

          ${this.showOptions ? this.renderOptionsPopover(t) : nothing}

          ${this.entries.length === 0
            ? html`<div class="smiles-bare-state">${this.format === 'molfile' ? t.emptyMolfileSpec : t.emptySpec}</div>`
            : this.loaderStatus === 'loading' || this.loaderStatus === 'idle'
              ? html`
                  <div class="smiles-bare-state" role="status" aria-live="polite">
                    <div class="smiles-spinner" aria-hidden="true"></div>
                    <span>${t.loading}</span>
                  </div>
                `
              : this.loaderStatus === 'error'
                ? html`
                    <div class="smiles-bare-state" role="alert">
                      <span>${t.loadError}</span>
                      <button type="button" class="smiles-retry-btn" @click="${() => this.retryLoad()}">
                        ${t.retry}
                      </button>
                    </div>
                  `
                : html`
                    <div class="smiles-bare-body">
                      ${this.renderMoleculesGrid(single, t)}
                    </div>
                  `}

          ${parseErrors.length > 0 && hasSvg
            ? html`
                <div class="smiles-bare-errors" role="alert">
                  ${parseErrors.map((m) => html`<div>${t.lineLabel} ${m.entry.line}: ${m.error}</div>`)}
                </div>
              `
            : nothing}
        </div>
      `;
    }

    return html`
      <div
        class="smiles-card ${this.expanded ? 'is-expanded' : ''} ${this.showOptions ? 'has-options-open' : ''}"
      >
        <div class="smiles-header">
          <div class="smiles-title-wrap">
            <span class="smiles-title-icon">${iconFlask(15)}</span>
            <span class="smiles-title">${headerTitle}</span>
            ${metaLabel ? html`<span class="smiles-kind-label">· ${metaLabel}</span>` : nothing}
          </div>
          <div class="smiles-toolbar">
            ${hasSvg && !this.showSource && this.loaderStatus === 'ready'
              ? html`
                  <button
                    type="button"
                    class="smiles-tool-btn"
                    title="${t.zoomOut}"
                    aria-label="${t.zoomOut}"
                    @click="${() => this.zoomBy(0.84)}"
                  >
                    ${iconZoomOut(14)}
                  </button>
                  <span class="smiles-zoom-readout">${zoomPct}%</span>
                  <button
                    type="button"
                    class="smiles-tool-btn"
                    title="${t.zoomIn}"
                    aria-label="${t.zoomIn}"
                    @click="${() => this.zoomBy(1.18)}"
                  >
                    ${iconZoomIn(14)}
                  </button>
                  <button
                    type="button"
                    class="smiles-tool-btn"
                    title="${t.fitView}"
                    aria-label="${t.fitView}"
                    @click="${() => this.fitView()}"
                  >
                    ${iconMinimize(14)}
                    <span class="smiles-tool-label">${t.fitShort}</span>
                  </button>
                  <button
                    type="button"
                    class="smiles-tool-btn"
                    title="${t.resetView}"
                    aria-label="${t.resetView}"
                    @click="${() => this.resetView()}"
                  >
                    ${iconRotateCcw(14)}
                    <span class="smiles-tool-label">${t.resetShort}</span>
                  </button>
                  <button
                    type="button"
                    class="smiles-tool-btn"
                    title="${t.downloadSvg}"
                    aria-label="${t.downloadSvg}"
                    @click="${() => this.downloadSvg()}"
                  >
                    ${iconDownload(14)}
                  </button>
                `
              : nothing}
            <button
              ${ref(this.optionsBtnRef)}
              type="button"
              class="smiles-tool-btn smiles-options-btn ${this.showOptions ? 'is-active' : ''} ${hasCustomOpts ? 'has-custom-opts' : ''}"
              title="${t.optionsTitle}"
              aria-label="${t.optionsTitle}"
              aria-expanded="${this.showOptions ? 'true' : 'false'}"
              @click="${() => (this.showOptions = !this.showOptions)}"
            >
              ${iconSettings(14)}
            </button>
            <button
              type="button"
              class="smiles-tool-btn ${this.showSource ? 'is-active' : ''}"
              title="${t.toggleSource}"
              aria-label="${t.toggleSource}"
              @click="${() => (this.showSource = !this.showSource)}"
            >
              ${iconCode(14)}
            </button>
            <button
              type="button"
              class="smiles-tool-btn ${this.copied ? 'is-active' : ''}"
              title="${this.copied ? t.copiedSource : t.copySource}"
              aria-label="${this.copied ? t.copiedSource : t.copySource}"
              @click="${() => this.copySource()}"
            >
              ${this.copied ? iconCheck(14) : iconCopy(14)}
            </button>
            ${!this.expanded
              ? html`
                  <button
                    type="button"
                    class="smiles-tool-btn smiles-expand-btn"
                    title="${t.expand}"
                    aria-label="${t.expand}"
                    @click="${() => this.requestExpand()}"
                  >
                    ${iconMaximize(14)}
                  </button>
                `
              : html`
                  <button
                    type="button"
                    class="smiles-tool-btn smiles-close-btn"
                    title="${t.collapse}"
                    aria-label="${t.collapse}"
                    @click="${() => this.requestClose()}"
                  >
                    ${iconX(15)}
                  </button>
                `}
          </div>
        </div>

        ${this.showOptions ? this.renderOptionsPopover(t) : nothing}

        ${this.showSource
          ? html`<pre class="smiles-source-pre">${this.spec}</pre>`
          : this.entries.length === 0
            ? html`<div class="smiles-state-box">${this.format === 'molfile' ? t.emptyMolfileSpec : t.emptySpec}</div>`
            : this.loaderStatus === 'loading' || this.loaderStatus === 'idle'
              ? html`
                  <div class="smiles-state-box" role="status" aria-live="polite">
                    <div class="smiles-spinner" aria-hidden="true"></div>
                    <span>${t.loading}</span>
                  </div>
                `
              : this.loaderStatus === 'error'
                ? html`
                    <div class="smiles-state-box" role="alert">
                      <span>${t.loadError}</span>
                      ${this.loadError ? html`<span class="smiles-mol-error-code">${this.loadError}</span>` : nothing}
                      <button type="button" class="smiles-retry-btn" @click="${() => this.retryLoad()}">
                        ${t.retry}
                      </button>
                    </div>
                  `
                : html`
                    <div
                      ${ref(this.stageRef)}
                      class="smiles-stage ${this.dragging ? 'is-dragging' : ''}"
                      title="${this.expanded ? t.interactionHintExpanded : t.interactionHint}"
                      @pointerdown="${(e: PointerEvent) => this.handlePointerDown(e)}"
                      @pointermove="${(e: PointerEvent) => this.handlePointerMove(e)}"
                      @pointerup="${(e: PointerEvent) => this.handlePointerUp(e)}"
                      @pointercancel="${(e: PointerEvent) => this.handlePointerUp(e)}"
                      @wheel="${(e: WheelEvent) => this.handleWheel(e)}"
                      @dblclick="${() => this.fitView()}"
                    >
                      <div
                        class="smiles-viewport"
                        style="transform: translate(${this.panX}px, ${this.panY}px) scale(${this.zoom});"
                      >
                        ${this.renderMoleculesGrid(single, t)}
                      </div>
                    </div>
                  `}

        ${!this.showSource && parseErrors.length > 0 && hasSvg
          ? html`
              <div class="smiles-errors" role="alert">
                ${parseErrors.map(
                  (m) =>
                    html`<div>${t.lineLabel} ${m.entry.line}: ${m.error}</div>`,
                )}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
