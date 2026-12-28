import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  BUILTIN_CONVERTERS,
  loadConverterConfig,
  normalizeExtensions,
  saveConverterConfig,
  type BuiltInConverterId,
  type ConverterConfigState,
  type CustomConverterPlugin,
} from '../../../domain/converters';
import {
  PLUGIN_TEMPLATES,
  runCustomConverterPlugin,
  SAMPLE_PLUGIN_TEMPLATE,
  type PluginLogEntry,
} from '../../../domain/plugin-runner';
import { iconAlertTriangle, iconPlus, iconTerminal, iconTrash, iconUpload } from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import baseStyles from '../../../styles/reset.css';
import styles from './viewer-converters-panel.css';

@customElement('viewer-converters-panel')
export class ViewerConvertersPanel extends LitElement {
  @property() lang: SupportedLang = 'ru';

  @state() private config: ConverterConfigState = loadConverterConfig();
  // the converter config of the open project file (per-file state): when the
  // shell provides one and it changes from outside, it replaces the panel's
  // working config; null keeps the global config the panel loads itself
  @property({ attribute: false }) converterConfig: ConverterConfigState | null = null;
  private appliedConverterConfig: ConverterConfigState | null = null;
  @state() private pluginName = '';
  @state() private pluginDesc = '';
  @state() private pluginExts = '.log2';
  @state() private pluginMode: 'text' | 'binary' = 'text';
  @state() private pluginPriority = 100;
  @state() private pluginCode = SAMPLE_PLUGIN_TEMPLATE;
  @state() private testStatus: 'idle' | 'ok' | 'err' = 'idle';
  @state() private testMessage = '';
  @state() private testLogs: PluginLogEntry[] = [];
  @state() private testDurationMs: number | null = null;
  @state() private testing = false;

  static styles = [baseStyles, styles];

  private emitChanged() {
    saveConverterConfig(this.config);
    this.dispatchEvent(new CustomEvent('converters-change', { detail: { config: this.config }, bubbles: true, composed: true }));
  }

  protected willUpdate(changed: Map<string, unknown>) {
    super.willUpdate(changed);
    if (changed.has('converterConfig') && this.converterConfig && this.converterConfig !== this.appliedConverterConfig) {
      this.config = this.converterConfig;
      this.appliedConverterConfig = this.converterConfig;
    }
  }

  private toggleBuiltIn(id: BuiltInConverterId, enabled: boolean) {
    const disabled = new Set(this.config.disabledBuiltins);
    if (enabled) disabled.delete(id);
    else disabled.add(id);
    this.config = { ...this.config, disabledBuiltins: Array.from(disabled) };
    this.emitChanged();
  }

  private togglePlugin(id: string, enabled: boolean) {
    this.config = {
      ...this.config,
      plugins: this.config.plugins.map((p) => (p.id === id ? { ...p, enabled } : p)),
    };
    this.emitChanged();
  }

  private removePlugin(id: string) {
    this.config = {
      ...this.config,
      plugins: this.config.plugins.filter((p) => p.id !== id),
    };
    this.emitChanged();
  }

  private async handleLoadFile(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (file.size > 512 * 1024) {
      this.testStatus = 'err';
      this.testMessage = getTranslation(this.lang).converters.pluginTooLarge;
      return;
    }
    const text = await file.text();
    this.pluginCode = text;
    if (!this.pluginName.trim()) {
      this.pluginName = file.name.replace(/\.[^.]+$/, '');
    }
    this.testStatus = 'idle';
    this.testMessage = '';
  }

  private applyTemplate(id: string) {
    const tpl = PLUGIN_TEMPLATES.find((item) => item.id === id);
    if (!tpl) return;
    this.pluginCode = tpl.code;
    this.pluginExts = tpl.exts;
    this.pluginMode = tpl.mode;
    if (!this.pluginName.trim()) {
      this.pluginName = this.lang === 'ru' ? tpl.labelRu : tpl.labelEn;
    }
    this.testStatus = 'idle';
    this.testMessage = '';
    this.testLogs = [];
    this.testDurationMs = null;
  }

  private async testDraftPlugin() {
    const t = getTranslation(this.lang).converters;
    if (!this.pluginCode.trim()) return;
    this.testing = true;
    this.testStatus = 'idle';
    this.testMessage = '';
    this.testLogs = [];
    this.testDurationMs = null;
    const samplePlugin: CustomConverterPlugin = {
      id: 'draft-test',
      name: this.pluginName.trim() || 'Draft',
      description: this.pluginDesc.trim(),
      extensions: normalizeExtensions(this.pluginExts),
      mode: this.pluginMode,
      enabled: true,
      priority: this.pluginPriority,
      code: this.pluginCode,
      addedAt: Date.now(),
    };
    const res = await runCustomConverterPlugin(samplePlugin, {
      fileName: 'sample' + (samplePlugin.extensions[0] || '.txt'),
      extension: samplePlugin.extensions[0] || '.txt',
      size: 42,
      text: 'col1,col2\nalpha,123\nINFO booted\nWARN low memory\nERROR disk full\nbeta,456',
      bytes: new Uint8Array([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00]),
    });
    this.testing = false;
    this.testLogs = res.logs ?? [];
    this.testDurationMs = res.durationMs ?? null;
    if (res.ok && res.output) {
      this.testStatus = 'ok';
      this.testMessage = `${t.testOk}\n${res.output.markdown.slice(0, 480)}`;
    } else {
      this.testStatus = 'err';
      this.testMessage = res.error || t.testFailed;
    }
  }

  private addPlugin(e: Event) {
    e.preventDefault();
    const name = this.pluginName.trim();
    const extensions = normalizeExtensions(this.pluginExts);
    const code = this.pluginCode.trim();
    if (!name || extensions.length === 0 || !code) {
      this.testStatus = 'err';
      this.testMessage = getTranslation(this.lang).converters.validationError;
      return;
    }
    const plugin: CustomConverterPlugin = {
      id: `plugin-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      description: this.pluginDesc.trim(),
      extensions,
      mode: this.pluginMode,
      enabled: true,
      priority: Number.isFinite(this.pluginPriority) ? this.pluginPriority : 100,
      code,
      addedAt: Date.now(),
    };
    this.config = { ...this.config, plugins: [plugin, ...this.config.plugins] };
    this.pluginName = '';
    this.pluginDesc = '';
    this.testStatus = 'ok';
    this.testMessage = getTranslation(this.lang).converters.pluginAdded;
    this.emitChanged();
  }

  private builtinName(id: BuiltInConverterId): { name: string; desc: string } {
    const c = getTranslation(this.lang).converters;
    const ru = this.lang === 'ru';
    switch (id) {
      case 'csv-tsv': return { name: c.builtinCsvTitle, desc: c.builtinCsvDesc };
      case 'pe-dump': return { name: c.builtinPeTitle, desc: c.builtinPeDesc };
      case 'json-yaml': return { name: c.builtinJsonYamlTitle, desc: c.builtinJsonYamlDesc };
      case 'ipynb': return { name: c.builtinIpynbTitle, desc: c.builtinIpynbDesc };
      case 'zip-list': return { name: c.builtinZipTitle, desc: c.builtinZipDesc };
      case 'media-preview': return { name: c.builtinMediaTitle, desc: c.builtinMediaDesc };
      case 'xml':
        return ru
          ? { name: 'XML-структура', desc: 'Дерево элементов, атрибуты и форматированный исходник' }
          : { name: 'XML Structure', desc: 'Element tree outline, attributes, and formatted source' };
      case 'toml-ini':
        return ru
          ? { name: 'TOML / INI конфигурация', desc: 'Секции, типы значений и таблицы параметров' }
          : { name: 'TOML / INI Config', desc: 'Sections, inferred value types, and parameter tables' };
      case 'latex-text':
        return ru
          ? { name: 'Документ LaTeX', desc: 'Заголовки, списки и формулы KaTeX в превью' }
          : { name: 'LaTeX Document', desc: 'Headings, lists and KaTeX formulas in the preview' };
      case 'archive-list':
        return ru
          ? { name: 'Архивы TAR / GZ / 7z', desc: 'Список содержимого TAR/TAR.GZ/TGZ и заголовок 7z' }
          : { name: 'TAR / GZ / 7z Archives', desc: 'TAR/TAR.GZ/TGZ listing and 7z container header' };
      case 'sqlite-dump':
        return ru
          ? { name: 'Базы SQLite3', desc: 'Схема таблиц (sqlite_master) и превью первых строк' }
          : { name: 'SQLite3 Databases', desc: 'Schema overview (sqlite_master) and sample rows' };
      case 'pdf-preview':
        return ru
          ? { name: 'Встроенный просмотр PDF', desc: 'Встроенный предпросмотр документа и метаданные PDF' }
          : { name: 'Embedded PDF Preview', desc: 'Built-in document preview and PDF metadata' };
      case 'fb2':
        return ru
          ? { name: 'Книги FB2', desc: 'FictionBook 2.0: заголовки, эпиграфы, стихи, таблицы и картинки' }
          : { name: 'FB2 Books', desc: 'FictionBook 2.0: headings, epigraphs, poetry, tables and images' };
      case 'pandoc-doc': return { name: c.builtinPandocDocTitle, desc: c.builtinPandocDocDesc };
      case 'hex-dump': return { name: c.builtinHexTitle, desc: c.builtinHexDesc };
    }
  }

  render() {
    const t = getTranslation(this.lang).converters;
    const disabled = new Set(this.config.disabledBuiltins);

    return html`
      <div class="cp-wrap">
        <div class="cp-section">
          <h3 class="cp-title">${t.builtinSectionTitle}</h3>
          <p class="cp-desc">${t.builtinSectionDesc}</p>
          <div class="cp-list">
            ${BUILTIN_CONVERTERS.map((conv) => {
              const info = this.builtinName(conv.id);
              const enabled = !disabled.has(conv.id);
              return html`
                <div class="cp-row">
                  <div class="cp-row-main">
                    <div class="cp-row-head">
                      <span class="cp-name">${info.name}</span>
                      ${conv.extensions.map((ext) => html`<span class="cp-ext">${ext}</span>`)}
                    </div>
                    <span class="cp-note">${info.desc}</span>
                  </div>
                  <div class="cp-row-actions">
                    <label class="cp-toggle">
                      <input
                        type="checkbox"
                        .checked="${enabled}"
                        @change="${(e: Event) => this.toggleBuiltIn(conv.id, (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${enabled ? t.enabled : t.disabled}</span>
                    </label>
                  </div>
                </div>
              `;
            })}
          </div>
        </div>

        <div class="cp-section">
          <h3 class="cp-title">${t.pluginsSectionTitle}</h3>
          <div class="cp-warning">
            ${iconAlertTriangle(16)}
            <span>${t.sandboxWarning}</span>
          </div>

          ${this.config.plugins.length > 0
            ? html`
                <div class="cp-list">
                  ${this.config.plugins.map(
                    (p) => html`
                      <div class="cp-row">
                        <div class="cp-row-main">
                          <div class="cp-row-head">
                            <span class="cp-name">${p.name}</span>
                            ${p.extensions.map((ext) => html`<span class="cp-ext">${ext}</span>`)}
                            <span class="cp-ext">${p.mode}</span>
                          </div>
                          ${p.description ? html`<span class="cp-note">${p.description}</span>` : nothing}
                        </div>
                        <div class="cp-row-actions">
                          <label class="cp-toggle">
                            <input
                              type="checkbox"
                              .checked="${p.enabled}"
                              @change="${(e: Event) => this.togglePlugin(p.id, (e.target as HTMLInputElement).checked)}"
                            />
                            <span>${p.enabled ? t.enabled : t.disabled}</span>
                          </label>
                          <app-button
                            size="xs"
                            variant="ghost"
                            aria-label="${t.removePlugin}"
                            title="${t.removePlugin}"
                            @click="${() => this.removePlugin(p.id)}"
                          >
                            <span slot="start">${iconTrash(13)}</span>
                          </app-button>
                        </div>
                      </div>
                    `,
                  )}
                </div>
              `
            : html`<p class="cp-desc">${t.noPlugins}</p>`}

          <form class="cp-form" @submit="${this.addPlugin}">
            <div class="cp-grid">
              <div class="cp-field">
                <label class="cp-label">${t.pluginNameLabel}</label>
                <input
                  class="cp-input"
                  type="text"
                  .value="${this.pluginName}"
                  placeholder="${t.pluginNamePlaceholder}"
                  @input="${(e: InputEvent) => {
                    this.pluginName = (e.target as HTMLInputElement).value;
                  }}"
                />
              </div>
              <div class="cp-field">
                <label class="cp-label">${t.pluginExtsLabel}</label>
                <input
                  class="cp-input"
                  type="text"
                  .value="${this.pluginExts}"
                  placeholder=".log2, .dat"
                  @input="${(e: InputEvent) => {
                    this.pluginExts = (e.target as HTMLInputElement).value;
                  }}"
                />
              </div>
              <div class="cp-field">
                <label class="cp-label">${t.pluginModeLabel}</label>
                <app-select
                  size="sm"
                  .options="${[
                    { value: 'text', label: t.modeText },
                    { value: 'binary', label: t.modeBinary },
                  ]}"
                  .value="${this.pluginMode}"
                  @change="${(e: CustomEvent<SelectChangeDetail>) => {
                    this.pluginMode = e.detail.value as 'text' | 'binary';
                  }}"
                ></app-select>
              </div>
              <div class="cp-field">
                <label class="cp-label">${t.pluginPriorityLabel}</label>
                <input
                  class="cp-input"
                  type="number"
                  .value="${String(this.pluginPriority)}"
                  @input="${(e: InputEvent) => {
                    this.pluginPriority = Number((e.target as HTMLInputElement).value) || 0;
                  }}"
                />
              </div>
            </div>

            <div class="cp-field">
              <label class="cp-label">${t.pluginDescLabel}</label>
              <input
                class="cp-input"
                type="text"
                .value="${this.pluginDesc}"
                placeholder="${t.pluginDescPlaceholder}"
                @input="${(e: InputEvent) => {
                  this.pluginDesc = (e.target as HTMLInputElement).value;
                }}"
              />
            </div>

            <div class="cp-field">
              <div class="cp-code-head">
                <label class="cp-label">${t.pluginCodeLabel}</label>
                <div class="cp-templates">
                  <span class="cp-tpl-label">${this.lang === 'ru' ? 'Шаблоны:' : 'Templates:'}</span>
                  ${PLUGIN_TEMPLATES.map(
                    (tpl) => html`
                      <button
                        type="button"
                        class="cp-tpl-btn"
                        @click="${() => this.applyTemplate(tpl.id)}"
                      >${this.lang === 'ru' ? tpl.labelRu : tpl.labelEn}</button>
                    `,
                  )}
                </div>
              </div>
              <textarea
                class="cp-textarea"
                .value="${this.pluginCode}"
                spellcheck="false"
                @input="${(e: InputEvent) => {
                  this.pluginCode = (e.target as HTMLTextAreaElement).value;
                }}"
              ></textarea>
            </div>

            <div class="cp-form-actions">
              <label class="cp-file-label">
                ${iconUpload(14)}
                <span>${t.loadJsFile}</span>
                <input class="cp-file-input" type="file" accept=".js,.mjs,.txt" @change="${this.handleLoadFile}" />
              </label>
              <app-button
                size="sm"
                variant="secondary"
                ?disabled="${this.testing}"
                @click="${() => void this.testDraftPlugin()}"
              >${this.testing ? '…' : t.testPlugin}</app-button>
              <app-button size="sm" variant="primary" type="submit">
                <span slot="start">${iconPlus(14)}</span>
                <span>${t.addPlugin}</span>
              </app-button>
            </div>

            <div class="cp-console ${this.testStatus === 'ok' ? 'is-ok' : this.testStatus === 'err' ? 'is-err' : ''}">
              <div class="cp-console-head">
                <span class="cp-console-title">
                  ${iconTerminal(13)}
                  <span>${this.lang === 'ru' ? 'Консоль песочницы' : 'Sandbox console'}</span>
                </span>
                <span class="cp-console-meta">
                  ${this.testDurationMs !== null ? `${this.testDurationMs.toFixed(1)} ms` : '—'}
                </span>
              </div>
              <div class="cp-console-body">
                ${this.testLogs.map(
                  (entry) => html`
                    <div class="cp-log-line is-${entry.level}">
                      <span class="cp-log-level">${entry.level.toUpperCase()}</span>
                      <span class="cp-log-text">${entry.text}</span>
                    </div>
                  `,
                )}
                ${this.testMessage
                  ? html`<div class="cp-console-out">${this.testMessage}</div>`
                  : html`<div class="cp-console-empty">${this.lang === 'ru' ? 'Нажмите «Проверить», чтобы запустить плагин и увидеть console.log / результат.' : 'Click "Test" to run the plugin and inspect console.log / output.'}</div>`}
              </div>
            </div>
          </form>
        </div>
      </div>
    `;
  }
}
