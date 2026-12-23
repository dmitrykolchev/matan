import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { parseCsvTable, serializeCsvTable } from '../../../domain/converters';
import type { SupportedLang } from '../../../types';
import {
  iconPlus,
  iconRotateCcw,
  iconSave,
  iconSearch,
  iconTrash,
} from '../../common/icons';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-csv-editor.css';

export interface CsvSaveDetail {
  content: string;
  rowCount: number;
  colCount: number;
}

type SortDir = 'none' | 'asc' | 'desc';

@customElement('viewer-csv-editor')
export class ViewerCsvEditor extends LitElement {
  static styles = [resetStyles, styles];

  @property({ type: String }) content = '';
  @property({ type: String }) extension = '.csv';
  @property({ type: String }) fileName = 'table.csv';
  @property({ type: String }) lang: SupportedLang = 'ru';

  @state() private delimiter = ',';
  @state() private headers: string[] = [];
  @state() private rows: string[][] = [];
  @state() private truncated = false;
  @state() private filter = '';
  @state() private sortCol: number | null = null;
  @state() private sortDir: SortDir = 'none';
  @state() private dirty = false;
  @state() private statusMsg = '';
  @state() private statusKind: 'idle' | 'ok' | 'warn' = 'idle';

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('content') || changed.has('extension')) {
      this.reloadFromContent();
    }
  }

  private reloadFromContent() {
    const parsed = parseCsvTable(this.content || '', this.extension || '.csv', 2000);
    this.delimiter = parsed.delimiter;
    this.headers = parsed.headers;
    this.rows = parsed.rows.map((r) => [...r]);
    this.truncated = parsed.truncated;
    this.dirty = false;
    this.sortCol = null;
    this.sortDir = 'none';
    if (parsed.truncated) {
      this.statusKind = 'warn';
      this.statusMsg = this.lang === 'ru'
        ? 'Таблица усечена до 2000 строк для быстрого редактирования.'
        : 'Table truncated to 2000 rows for responsive editing.';
    } else {
      this.statusKind = 'idle';
      this.statusMsg = '';
    }
  }

  private toggleSort(colIdx: number) {
    if (this.sortCol !== colIdx) {
      this.sortCol = colIdx;
      this.sortDir = 'asc';
    } else if (this.sortDir === 'asc') {
      this.sortDir = 'desc';
    } else if (this.sortDir === 'desc') {
      this.sortCol = null;
      this.sortDir = 'none';
    } else {
      this.sortDir = 'asc';
    }
  }

  private visibleRows(): Array<{ rowIndex: number; cells: string[] }> {
    const q = this.filter.trim().toLowerCase();
    const indexed = this.rows.map((cells, rowIndex) => ({ rowIndex, cells }));
    const filtered = q
      ? indexed.filter((item) => item.cells.some((c) => c.toLowerCase().includes(q)))
      : indexed;

    if (this.sortCol !== null && this.sortDir !== 'none') {
      const col = this.sortCol;
      const mult = this.sortDir === 'asc' ? 1 : -1;
      return [...filtered].sort((a, b) => {
        const av = a.cells[col] ?? '';
        const bv = b.cells[col] ?? '';
        const an = av.trim() !== '' ? Number(av.replace(',', '.')) : NaN;
        const bn = bv.trim() !== '' ? Number(bv.replace(',', '.')) : NaN;
        if (Number.isFinite(an) && Number.isFinite(bn)) return (an - bn) * mult;
        return av.localeCompare(bv, undefined, { numeric: true, sensitivity: 'base' }) * mult;
      });
    }
    return filtered;
  }

  private updateCell(rowIndex: number, colIndex: number, value: string) {
    const next = this.rows.map((r, ri) => {
      if (ri !== rowIndex) return r;
      const copy = [...r];
      copy[colIndex] = value;
      return copy;
    });
    this.rows = next;
    this.dirty = true;
    this.statusKind = 'idle';
    this.statusMsg = this.lang === 'ru' ? 'Есть несохранённые изменения.' : 'Unsaved changes.';
  }

  private addRow() {
    const colCount = Math.max(1, this.headers.length);
    if (this.headers.length === 0) {
      this.headers = ['col_1'];
    }
    this.rows = [...this.rows, Array.from({ length: colCount }, () => '')];
    this.dirty = true;
    this.statusKind = 'idle';
    this.statusMsg = this.lang === 'ru' ? 'Добавлена новая строка.' : 'New row added.';
  }

  private deleteRow(rowIndex: number) {
    this.rows = this.rows.filter((_, idx) => idx !== rowIndex);
    this.dirty = true;
    this.statusKind = 'idle';
    this.statusMsg = this.lang === 'ru' ? 'Строка удалена (не забудьте сохранить).' : 'Row deleted (save to persist).';
  }

  private resetEdits() {
    this.reloadFromContent();
    this.statusKind = 'idle';
    this.statusMsg = this.lang === 'ru' ? 'Изменения сброшены.' : 'Changes reset.';
  }

  private handleSave() {
    const serialized = serializeCsvTable(this.headers, this.rows, this.delimiter);
    this.dirty = false;
    this.statusKind = 'ok';
    this.statusMsg = this.lang === 'ru'
      ? `Сохранено: ${this.rows.length} строк.`
      : `Saved: ${this.rows.length} rows.`;
    this.dispatchEvent(
      new CustomEvent<CsvSaveDetail>('csv-save', {
        detail: {
          content: serialized,
          rowCount: this.rows.length,
          colCount: this.headers.length,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    const ru = this.lang === 'ru';
    const delimLabel = this.delimiter === '\t' ? 'TAB' : this.delimiter;
    const shown = this.visibleRows();

    return html`
      <div class="csv-card">
        <div class="csv-toolbar">
          <div class="csv-search-wrap">
            <span class="csv-search-icon">${iconSearch(14)}</span>
            <input
              class="csv-search-input"
              type="search"
              .value="${this.filter}"
              placeholder="${ru ? 'Фильтр по всем столбцам…' : 'Filter across all columns…'}"
              aria-label="${ru ? 'Фильтр таблицы' : 'Filter table'}"
              @input="${(e: Event) => {
                this.filter = (e.target as HTMLInputElement).value;
              }}"
            />
          </div>

          <div class="csv-meta">
            <span class="csv-chip">${delimLabel}</span>
            <span class="csv-meta-text">
              ${shown.length === this.rows.length
                ? `${this.rows.length} ${ru ? 'стр.' : 'rows'}`
                : `${shown.length} / ${this.rows.length}`}
            </span>
          </div>

          <div class="csv-actions">
            <button type="button" class="csv-btn" @click="${() => this.addRow()}">
              ${iconPlus(13)}
              <span>${ru ? 'Строка' : 'Row'}</span>
            </button>
            <button
              type="button"
              class="csv-btn"
              ?disabled="${!this.dirty}"
              @click="${() => this.resetEdits()}"
            >
              ${iconRotateCcw(13)}
              <span>${ru ? 'Сброс' : 'Reset'}</span>
            </button>
            <button
              type="button"
              class="csv-btn is-primary"
              ?disabled="${!this.dirty}"
              @click="${() => this.handleSave()}"
            >
              ${iconSave(13)}
              <span>${ru ? 'Сохранить' : 'Save'}</span>
            </button>
          </div>
        </div>

        <div class="csv-table-wrap">
          ${this.headers.length === 0
            ? html`<div class="csv-empty">${ru ? 'Пустая таблица. Нажмите «Строка», чтобы добавить данные.' : 'Empty table. Click "Row" to add data.'}</div>`
            : html`
                <table class="csv-table">
                  <thead>
                    <tr>
                      <th class="csv-th-idx">#</th>
                      ${this.headers.map((h, ci) => {
                        const active = this.sortCol === ci && this.sortDir !== 'none';
                        const indicator = active ? (this.sortDir === 'asc' ? '▲' : '▼') : '⇅';
                        return html`
                          <th class="csv-th">
                            <button
                              type="button"
                              class="csv-sort-btn ${active ? 'is-active' : ''}"
                              title="${ru ? 'Сортировать по столбцу' : 'Sort column'}"
                              @click="${() => this.toggleSort(ci)}"
                            >
                              <span class="csv-th-label">${h || `col_${ci + 1}`}</span>
                              <span class="csv-sort-ind">${indicator}</span>
                            </button>
                          </th>
                        `;
                      })}
                      <th class="csv-th-act"></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${shown.length === 0
                      ? html`
                          <tr>
                            <td class="csv-no-match" colspan="${this.headers.length + 2}">
                              ${ru ? 'Нет строк, подходящих под фильтр.' : 'No rows match the current filter.'}
                            </td>
                          </tr>
                        `
                      : shown.map(
                          (item) => html`
                            <tr>
                              <td class="csv-td-idx">${item.rowIndex + 1}</td>
                              ${this.headers.map(
                                (_, ci) => html`
                                  <td class="csv-td">
                                    <input
                                      class="csv-cell-input"
                                      type="text"
                                      .value="${item.cells[ci] ?? ''}"
                                      @input="${(e: Event) => {
                                        this.updateCell(item.rowIndex, ci, (e.target as HTMLInputElement).value);
                                      }}"
                                    />
                                  </td>
                                `,
                              )}
                              <td class="csv-td-act">
                                <button
                                  type="button"
                                  class="csv-del-btn"
                                  title="${ru ? 'Удалить строку' : 'Delete row'}"
                                  aria-label="${ru ? 'Удалить строку' : 'Delete row'}"
                                  @click="${() => this.deleteRow(item.rowIndex)}"
                                >
                                  ${iconTrash(12)}
                                </button>
                              </td>
                            </tr>
                          `,
                        )}
                  </tbody>
                </table>
              `}
        </div>

        <div class="csv-status ${this.statusKind === 'ok' ? 'is-ok' : this.statusKind === 'warn' ? 'is-warn' : ''}" title="${this.statusMsg}">
          <span class="csv-status-text">${this.statusMsg || (this.truncated ? '' : '\u00A0')}</span>
        </div>
      </div>
    `;
  }
}
