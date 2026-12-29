import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { MenuItemSelectDetail } from '../common/app-menu-item/app-menu-item';
import {
  iconCode,
  iconFlask,
  iconGraduationCap,
  iconLineChart,
  iconMoreHorizontal,
  iconQuote,
  iconList,
  iconCheck,
  iconLink,
  iconImage,
  iconTable,
  iconSeparator,
  iconSearch,
  iconSave,
  iconSettings,
  iconSparkles,
  iconShieldCheck,
  iconGitCompare,
  iconGlobe,
  iconPlus,
} from '../common/icons';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-toolbar-separator/app-toolbar-separator';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-divider/app-menu-divider';
import '../common/app-menu-item/app-menu-item';
import './viewer-mode-switch/viewer-mode-switch';
import type { WorkspaceMode } from './viewer-mode-switch/viewer-mode-switch';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-editor-toolbar.css';

// a markdown snippet request: replace the current selection with
// prefix+body+suffix (body = the selected text, or the placeholder when
// nothing is selected); the shell applies it through Monaco
export interface EditorSnippetDetail {
  prefix: string;
  suffix: string;
  placeholder: string;
}

// the canonical BusinessUI blog-editor markdown toolbar: one app-toolbar row at
// size sm with app-toolbar-button and app-toolbar-separator children, plus
// the Textbook («Учебник») authoring snippets palette. A dumb renderer over the
// shell state: the snippet strings are wired here, the Monaco edit lives in the
// shell. The host is display: contents so the row stays a direct flex item of
// .editor-pane, exactly as when the markup lived in the shell.
@customElement('viewer-editor-toolbar')
export class ViewerEditorToolbar extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property() mdLineNumbers: 'on' | 'off' = 'off';
  @property() mdWordWrap: 'on' | 'off' = 'on';
  @property({ type: Boolean }) splitScrollSync = true;
  @property({ type: Boolean }) splitSwapped = false;
  @property({ type: Boolean }) dirty = false;
  @property({ type: Boolean }) isDraft = false;
  // shown when only the editor pane is visible (edit/raw mode) to switch back without duplication in split mode
  @property({ type: Boolean }) modeSwitch = false;
  @property() mode: WorkspaceMode = 'edit';
  @property({ type: Boolean }) showSave = true;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const b = t.viewer.editorToolbar;
    const tips = b.tips;
    const sn = b.snippets;
    return html`
      <app-toolbar class="editor-toolbar" size="sm">
        <app-toolbar-button
          aria-label="${tips.h2}"
          @click="${() => this.emit('editor-snippet', { prefix: '\n## ', suffix: '\n', placeholder: b.h2 })}"
        >${b.h2}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h3}"
          @click="${() => this.emit('editor-snippet', { prefix: '\n### ', suffix: '\n', placeholder: b.h3 })}"
        >${b.h3}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h4}"
          @click="${() => this.emit('editor-snippet', { prefix: '\n#### ', suffix: '\n', placeholder: b.h4 })}"
        >${b.h4}</app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.bold}"
          @click="${() => this.emit('editor-snippet', { prefix: '**', suffix: '**', placeholder: b.bold })}"
        >${b.bold}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.italic}"
          @click="${() => this.emit('editor-snippet', { prefix: '*', suffix: '*', placeholder: b.italic })}"
        ><em>${b.italic}</em></app-toolbar-button>
        <!-- code and code block moved into the «More» menu -->
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.formula}"
          @click="${() => this.emit('editor-snippet', { prefix: '$', suffix: '$', placeholder: 'x^2' })}"
        >${b.formula}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.formulaBlock}"
          title="${tips.formulaBlock}"
          @click="${() => this.emit('editor-formula-builder')}"
        >${b.formulaBlock}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.chemistryBuilder}"
          title="${tips.chemistryBuilder}"
          @click="${() => this.emit('editor-chemistry-builder')}"
        >
          <span slot="start">${iconFlask(13)}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.matan}"
          title="${tips.matan}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.emit('editor-textbook', { value: e.detail.value })}"
        >
          <span slot="start">${iconGraduationCap(13)}</span>
          <app-menu-header label="${sn.headerBlocks}"></app-menu-header>
          <app-menu-item value="definition" label="${sn.definition}"></app-menu-item>
          <app-menu-item value="theorem" label="${sn.theorem}"></app-menu-item>
          <app-menu-item value="proof" label="${sn.proof}"></app-menu-item>
          <app-menu-item value="remark" label="${sn.remark}"></app-menu-item>
          <app-menu-item value="example" label="${sn.example}"></app-menu-item>
          <app-menu-item value="exercise" label="${sn.exercise}"></app-menu-item>
          <app-menu-item value="plot" .icon="${iconLineChart(14)}" label="${sn.plot}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-header label="${sn.headerSets}"></app-menu-header>
          <app-menu-item value="realSet" label="${sn.realSet}"></app-menu-item>
          <app-menu-item value="quantifiers" label="${sn.quantifiers}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-header label="${sn.headerCalculus}"></app-menu-header>
          <app-menu-item value="limit" label="${sn.limit}"></app-menu-item>
          <app-menu-item value="sum" label="${sn.sum}"></app-menu-item>
          <app-menu-item value="integral" label="${sn.integral}"></app-menu-item>
          <app-menu-item value="fraction" label="${sn.fraction}"></app-menu-item>
          <app-menu-item value="cases" label="${sn.cases}"></app-menu-item>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.more}"
          title="${tips.more}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.emit('editor-more', { value: e.detail.value })}"
        >
          <span slot="start">${iconMoreHorizontal(13)}</span>
          <app-menu-item value="quote" .icon="${iconQuote(14)}" label="${b.quote}"></app-menu-item>
          <app-menu-item value="list" .icon="${iconList(14)}" label="${b.list}"></app-menu-item>
          <app-menu-item value="checklist" .icon="${iconCheck(14)}" label="${b.checklist}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="code" .icon="${iconCode(14)}" label="${b.code}"></app-menu-item>
          <app-menu-item value="code-block" .icon="${iconCode(14)}" label="${b.codeBlock}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="link" .icon="${iconLink(14)}" label="${b.link}"></app-menu-item>
          <app-menu-item value="image" .icon="${iconImage(14)}" label="${b.image}"></app-menu-item>
          <app-menu-item value="table" .icon="${iconTable(14)}" label="${b.table}"></app-menu-item>
          <app-menu-item value="hr" .icon="${iconSeparator(14)}" label="${b.hr}"></app-menu-item>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.ai}"
          title="${tips.ai}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.emit('editor-ai', { value: e.detail.value })}"
        >
          <span slot="start">${iconSparkles(13)}</span>
          <span>${b.ai}</span>
          <app-menu-header label="${b.aiHeaderWrite}"></app-menu-header>
          <app-menu-item value="rewrite-diff" .icon="${iconGitCompare(14)}" label="${b.aiRewriteDiff}" title="${b.aiRewriteDiffDesc}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="continue" label="${b.aiContinue}" title="${b.aiContinueDesc}"></app-menu-item>
          <app-menu-item value="rewrite" label="${b.aiRewrite}" title="${b.aiRewriteDesc}"></app-menu-item>
          <app-menu-item value="formatLatex" label="${b.aiFormatLatex}" title="${b.aiFormatLatexDesc}"></app-menu-item>
          <app-menu-item value="generate" label="${b.aiGenerate}" title="${b.aiGenerateDesc}"></app-menu-item>
          <app-menu-item value="translate" .icon="${iconGlobe(14)}" label="${b.aiTranslate}" title="${b.aiTranslateDesc}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="verify" .icon="${iconShieldCheck(14)}" label="${b.aiVerify}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="add-context" .icon="${iconPlus(14)}" label="${b.aiAddContext}" title="${b.aiAddContextDesc}"></app-menu-item>
          <app-menu-item value="ask-selection" .icon="${iconSparkles(14)}" label="${b.aiAskSelection}"></app-menu-item>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button aria-label="${tips.search}" title="${tips.search}" @click="${() => this.emit('editor-find')}">
          <span slot="start">${iconSearch(13)}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <!-- editor view settings: checkable menu items toggle the code editor hooks -->
        <app-toolbar-button
          aria-label="${tips.settings}"
          title="${tips.settings}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.emit('editor-settings', { value: e.detail.value })}"
        >
          <span slot="start">${iconSettings(13)}</span>
          <app-menu-item
            value="line-numbers"
            checkable
            .checked="${this.mdLineNumbers === 'on'}"
            label="${b.lineNumbers}"
          ></app-menu-item>
          <app-menu-item
            value="word-wrap"
            checkable
            .checked="${this.mdWordWrap === 'on'}"
            label="${b.wordWrap}"
          ></app-menu-item>
          <app-menu-item
            value="split-scroll-sync"
            checkable
            .checked="${this.splitScrollSync}"
            label="${b.scrollSync}"
          ></app-menu-item>
          <app-menu-item
            value="split-swap"
            checkable
            .checked="${this.splitSwapped}"
            label="${b.splitSwap}"
          ></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <!-- the Monaco options modal opens from here as well -->
          <app-menu-item value="options" label="${t.settings.editorOptionsBtn}"></app-menu-item>
        </app-toolbar-button>

        ${this.showSave
          ? html`
              <app-toolbar-button
                class="save-btn tb-trailing-start ${this.dirty || this.isDraft ? 'is-save-pending' : ''}"
                aria-label="${t.viewer.save}"
                title="${t.viewer.save} (Ctrl+S)"
                ?disabled="${!this.dirty && !this.isDraft}"
                @click="${() => this.emit('save')}"
              >
                <span slot="start">${iconSave(14)}</span>
              </app-toolbar-button>
            `
          : nothing}

        ${this.modeSwitch
          ? html`<viewer-mode-switch class="${this.showSave ? '' : 'tb-trailing-start'}" .lang="${this.lang}" .mode="${this.mode}"></viewer-mode-switch>`
          : nothing}
      </app-toolbar>
    `;
  }
}
