// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-csv-editor/viewer-csv-editor';
import type { CsvSaveDetail, ViewerCsvEditor } from '../../src/components/viewer/viewer-csv-editor/viewer-csv-editor';

describe('viewer-csv-editor UI', () => {
  it('renders rows, filters, sorts numerically, edits cells, and emits csv-save', async () => {
    const el = document.createElement('viewer-csv-editor') as ViewerCsvEditor;
    el.lang = 'ru';
    el.extension = '.csv';
    el.content = 'Name,Score\nAlice,90\nBob,100\nCharlie,75';
    document.body.appendChild(el);
    await el.updateComplete;

    const sr = el.shadowRoot!;
    expect(sr.querySelectorAll('tbody tr').length).toBe(3);

    // Numeric sort ascending on Score column
    const sortBtns = sr.querySelectorAll<HTMLButtonElement>('.csv-sort-btn');
    sortBtns[1].click();
    await el.updateComplete;
    const firstRowInputs = sr.querySelectorAll<HTMLInputElement>('tbody tr:first-child .csv-cell-input');
    expect(firstRowInputs[0].value).toBe('Charlie');
    expect(firstRowInputs[1].value).toBe('75');

    // Filter rows
    const filterInput = sr.querySelector<HTMLInputElement>('.csv-search-input')!;
    filterInput.value = 'bob';
    filterInput.dispatchEvent(new Event('input'));
    await el.updateComplete;
    expect(sr.querySelectorAll('tbody tr').length).toBe(1);

    // Edit cell and save
    let saved: CsvSaveDetail | null = null;
    el.addEventListener('csv-save', (ev) => {
      saved = (ev as CustomEvent<CsvSaveDetail>).detail;
    });
    const cell = sr.querySelector<HTMLInputElement>('tbody tr .csv-cell-input')!;
    cell.value = 'Bobby';
    cell.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const saveBtn = sr.querySelector<HTMLButtonElement>('.csv-btn.is-primary')!;
    expect(saveBtn.disabled).toBe(false);
    saveBtn.click();
    await el.updateComplete;

    expect(saved).not.toBeNull();
    expect(saved!.content).toContain('Bobby,100');
    expect(saved!.rowCount).toBe(3);
    el.remove();
  });
});
