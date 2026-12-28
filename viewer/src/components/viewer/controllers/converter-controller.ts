import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { fetchPandocStatus, pandocPreview, readAnyBinarySlice, readLibraryBinarySlice } from '../../../domain/api';
import {
  base64ToBytes,
  convertZipToMarkdown,
  findMatchingBuiltIn,
  findMatchingCustomPlugin,
  HEX_PAGE_SIZE,
  MEDIA_PREVIEW_MAX_BYTES,
  parseZipEocd,
  PE_HEADER_READ_SIZE,
  runBuiltInConverter,
  ZIP_CD_MAX_BYTES,
  ZIP_TAIL_READ_SIZE,
  type ConverterConfigState,
} from '../../../domain/converters';
import { fileExtension, formatFileSize, monacoLanguageForFile } from '../../../domain/file-types';
import { runCustomConverterPlugin } from '../../../domain/plugin-runner';
import type { BrowserLocalFile } from '../document-opener';

export interface ActiveBinaryRef {
  source: 'library' | 'external' | 'local';
  libraryId?: string;
  relPath?: string;
  absPath?: string;
  localKey?: string;
  fileName: string;
  size: number;
}

export interface ConverterControllerHost {
  getCurrentLang(): SupportedLang;
  getConverterConfig(): ConverterConfigState;
  getBrowserLocalFile(key: string): BrowserLocalFile | undefined;
  getActiveBinaryRef(): ActiveBinaryRef | null;
  setActiveBinaryRef(ref: ActiveBinaryRef | null): void;
  getActiveHexOffset(): number;
  setActiveHexOffset(offset: number): void;
  setActiveHexTotalSize(size: number): void;
  setActiveConverterViewMode(mode: 'converted' | 'hex'): void;
  setActiveConverterLabel(label: string): void;
  setActiveConverterSummary(summary: string): void;
  setActiveConverterWarnings(warnings: string[]): void;
  setActiveConverterError(error: string): void;
  setPreviewContent(markdown: string): void;
  setActivePdfUrl?(url: string): void;
  /** the converter's source-line map for the generated markdown (null when the
   *  converter records none): split-mode sync reads it to place the editor on
   *  the block a preview block came from */
  setActiveConverterLineMap(map: number[] | null): void;
}

export class ConverterController {
  constructor(private readonly host: ConverterControllerHost) {}

  async runTextConverter(fileName: string, content: string, size: number): Promise<void> {
    const ext = fileExtension(fileName);
    const config = this.host.getConverterConfig();
    const plugin = findMatchingCustomPlugin(fileName, config);
    const input = { fileName, extension: ext, size, text: content };
    this.host.setActiveConverterWarnings([]);
    this.host.setActiveConverterError('');
    this.host.setActivePdfUrl?.('');
    this.host.setActiveConverterLineMap(null);

    if (plugin) {
      const res = await runCustomConverterPlugin(plugin, input);
      if (res.ok && res.output) {
        this.host.setActiveConverterLabel(plugin.name);
        this.host.setActiveConverterSummary(res.output.summary);
        this.host.setActiveConverterWarnings(res.output.warnings ?? []);
        this.host.setPreviewContent(res.output.markdown);
        return;
      }
      this.host.setActiveConverterError(
        res.error || getTranslation(this.host.getCurrentLang()).converters.pluginErrorBanner,
      );
    }

    const builtIn = findMatchingBuiltIn(fileName, config, false);
    if (builtIn) {
      const out = runBuiltInConverter(builtIn.id, input);
      this.host.setActiveConverterLineMap(out.lineMap ?? null);
      this.host.setActiveConverterLabel(plugin ? `${plugin.name} → ${out.title}` : out.title);
      this.host.setActiveConverterSummary(out.summary);
      this.host.setActiveConverterWarnings(out.warnings ?? []);
      this.host.setPreviewContent(out.markdown);
      return;
    }

    this.host.setActiveConverterLabel(plugin?.name ?? ext);
    this.host.setActiveConverterSummary('');
    this.host.setPreviewContent(`\`\`\`${monacoLanguageForFile(fileName)}\n${content.slice(0, 65536)}\n\`\`\``);
  }

  async loadBinarySlice(
    refObj: ActiveBinaryRef,
    offset: number,
    length: number,
  ): Promise<{ ok: boolean; bytes: Uint8Array; totalSize: number; message?: string }> {
    if (refObj.source === 'local' && refObj.localKey) {
      const entry = this.host.getBrowserLocalFile(refObj.localKey);
      const raw = entry?.bytes ?? new Uint8Array(0);
      const start = Math.max(0, Math.min(offset, raw.length));
      const slice = raw.slice(start, Math.min(raw.length, start + length));
      return { ok: true, bytes: slice, totalSize: raw.length };
    }
    if (refObj.source === 'library' && refObj.libraryId && refObj.relPath) {
      const res = await readLibraryBinarySlice(refObj.libraryId, refObj.relPath, offset, length);
      if (!res.ok || !res.content) return { ok: false, bytes: new Uint8Array(0), totalSize: 0 };
      return { ok: true, bytes: base64ToBytes(res.content), totalSize: res.size || refObj.size };
    }
    if (refObj.source === 'external' && refObj.absPath) {
      const res = await readAnyBinarySlice(refObj.absPath, offset, length);
      if (!res.ok || !res.content) return { ok: false, bytes: new Uint8Array(0), totalSize: 0 };
      return { ok: true, bytes: base64ToBytes(res.content), totalSize: res.size || refObj.size };
    }
    return { ok: false, bytes: new Uint8Array(0), totalSize: 0 };
  }

  async renderBinaryView(
    refObj: ActiveBinaryRef,
    viewMode: 'converted' | 'hex',
    offset = 0,
  ): Promise<void> {
    this.host.setActiveBinaryRef(refObj);
    this.host.setActiveConverterWarnings([]);
    this.host.setActiveConverterError('');
    this.host.setActivePdfUrl?.('');
    // binary converters never record source lines: the split sync falls back
    // to the relative-ratio mode for them
    this.host.setActiveConverterLineMap(null);
    const ext = fileExtension(refObj.fileName);
    const config = this.host.getConverterConfig();
    const plugin = findMatchingCustomPlugin(refObj.fileName, config);
    const builtIn = findMatchingBuiltIn(refObj.fileName, config, true);
    const builtInId = builtIn?.id ?? null;

    if (viewMode === 'hex' || (!plugin && builtInId === 'hex-dump') || (!plugin && !builtInId)) {
      const safeOffset = Math.max(0, offset);
      const slice = await this.loadBinarySlice(refObj, safeOffset, HEX_PAGE_SIZE);
      if (!slice.ok) {
        this.host.setActiveConverterError(
          slice.message || getTranslation(this.host.getCurrentLang()).viewer.fileMissing,
        );
        this.host.setPreviewContent('');
        return;
      }
      this.host.setActiveConverterViewMode('hex');
      this.host.setActiveHexOffset(safeOffset);
      this.host.setActiveHexTotalSize(slice.totalSize);
      const out = runBuiltInConverter('hex-dump', {
        fileName: refObj.fileName,
        extension: ext,
        size: slice.totalSize,
        offset: safeOffset,
        bytes: slice.bytes,
      });
      this.host.setActiveConverterLabel(out.title);
      this.host.setActiveConverterSummary(out.summary);
      this.host.setActiveConverterWarnings(out.warnings ?? []);
      this.host.setPreviewContent(out.markdown);
      return;
    }

    // zip central directory lives at the end of the archive: read the tail
    // slice, locate the EOCD, fetch the directory slice (custom plugins for
    // .zip keep the generic prefix-slice path below)
    if (!plugin && builtInId === 'zip-list') {
      const totalSize = refObj.size || 0;
      const tailOffset = Math.max(0, totalSize - ZIP_TAIL_READ_SIZE);
      const tailSlice = await this.loadBinarySlice(refObj, tailOffset, ZIP_TAIL_READ_SIZE);
      if (!tailSlice.ok) {
        this.host.setActiveConverterError(
          tailSlice.message || getTranslation(this.host.getCurrentLang()).viewer.fileMissing,
        );
        this.host.setPreviewContent('');
        return;
      }
      this.host.setActiveConverterViewMode('converted');
      this.host.setActiveHexOffset(0);
      this.host.setActiveHexTotalSize(tailSlice.totalSize);
      const eocd = parseZipEocd(tailSlice.bytes, tailOffset);
      let cdBytes: Uint8Array = new Uint8Array(0);
      let cdTruncated = true;
      if (eocd) {
        const cdLen = Math.min(eocd.cdSize, ZIP_CD_MAX_BYTES);
        const cdSlice = await this.loadBinarySlice(refObj, eocd.cdOffset, cdLen);
        cdTruncated = !cdSlice.ok || eocd.cdSize > ZIP_CD_MAX_BYTES;
        if (cdSlice.ok) cdBytes = cdSlice.bytes;
      }
      const out = convertZipToMarkdown({
        fileName: refObj.fileName,
        extension: ext,
        size: tailSlice.totalSize,
        tailOffset,
        cdBytes,
        cdTruncated,
        zip64: eocd?.zip64 ?? false,
      });
      this.host.setActiveConverterLabel(out.title);
      this.host.setActiveConverterSummary(out.summary);
      this.host.setActiveConverterWarnings(out.warnings ?? []);
      this.host.setPreviewContent(out.markdown);
      return;
    }

    // media/PDF/archive/SQLite converters need full bytes (bounded at 20 MB);
    // PE dumps only need the header slice.
    const FULL_READ_MAX = MEDIA_PREVIEW_MAX_BYTES;
    const needsFullBytes =
      builtInId === 'media-preview' ||
      builtInId === 'pdf-preview' ||
      builtInId === 'archive-list' ||
      builtInId === 'sqlite-dump' ||
      builtInId === 'pandoc-doc';
    const readLen =
      builtInId === 'pe-dump'
        ? PE_HEADER_READ_SIZE
        : needsFullBytes
          ? Math.min(refObj.size || FULL_READ_MAX, FULL_READ_MAX)
          : Math.min(refObj.size || PE_HEADER_READ_SIZE, PE_HEADER_READ_SIZE);
    const slice = await this.loadBinarySlice(refObj, 0, readLen);
    if (!slice.ok) {
      this.host.setActiveConverterError(
        slice.message || getTranslation(this.host.getCurrentLang()).viewer.fileMissing,
      );
      this.host.setPreviewContent('');
      return;
    }
    this.host.setActiveConverterViewMode('converted');
    this.host.setActiveHexOffset(0);
    this.host.setActiveHexTotalSize(slice.totalSize);
    const input = {
      fileName: refObj.fileName,
      extension: ext,
      size: slice.totalSize,
      offset: 0,
      bytes: slice.bytes,
    };
    // text-mode converters consume decoded text, not raw bytes: a text file
    // misclassified as binary (stray NULs) still reaches its converter here
    if (builtIn?.mode === 'text') {
      (input as { text?: string }).text = new TextDecoder().decode(slice.bytes);
    }

    if (plugin) {
      const res = await runCustomConverterPlugin(plugin, input);
      if (res.ok && res.output) {
        this.host.setActiveConverterLabel(plugin.name);
        this.host.setActiveConverterSummary(res.output.summary);
        this.host.setActiveConverterWarnings(res.output.warnings ?? []);
        this.host.setPreviewContent(res.output.markdown);
        return;
      }
      this.host.setActiveConverterError(
        res.error || getTranslation(this.host.getCurrentLang()).converters.pluginErrorBanner,
      );
    }

    // office documents: rendered by the managed pandoc binary (async, outside
    // the synchronous built-in registry); a missing pandoc keeps the hex view
    // reachable through the mode toggle
    if (builtInId === 'pandoc-doc') {
      const t = getTranslation(this.host.getCurrentLang()).converters;
      const status = await fetchPandocStatus();
      if (status.state !== 'installed' || !status.binaryPath) {
        this.host.setActiveConverterError(t.pandocMissingBanner);
        this.host.setPreviewContent('');
        return;
      }
      // visible «converting…» state while the binary runs: the pane would
      // otherwise sit blank for the whole conversion
      this.host.setActiveConverterLabel(t.builtinPandocDocTitle);
      this.host.setActiveConverterSummary(`Pandoc · ${formatFileSize(slice.totalSize)}`);
      this.host.setPreviewContent(`> ${t.pandocConverting}`);
      const res = await pandocPreview(refObj.fileName, slice.bytes);
      if (!res.ok) {
        this.host.setActiveConverterError(res.error || t.pandocPreviewError);
        this.host.setPreviewContent('');
        return;
      }
      const warnings = [...res.warnings];
      if (res.skippedImages > 0) warnings.push(t.pandocImagesSkipped);
      if (slice.totalSize > slice.bytes.length) warnings.push(t.pandocPreviewTruncated);
      this.host.setActiveConverterWarnings(warnings);
      this.host.setPreviewContent(res.markdown);
      return;
    }

    if (builtInId === 'pdf-preview' && slice.bytes.length > 0 && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
      const copy = new Uint8Array(slice.bytes.byteLength);
      copy.set(slice.bytes);
      const blob = new Blob([copy], { type: 'application/pdf' });
      this.host.setActivePdfUrl?.(URL.createObjectURL(blob));
    }

    const out = runBuiltInConverter(builtInId ?? 'hex-dump', input);
    this.host.setActiveConverterLabel(plugin ? `${plugin.name} → ${out.title}` : out.title);
    this.host.setActiveConverterSummary(out.summary);
    this.host.setActiveConverterWarnings(out.warnings ?? []);
    this.host.setPreviewContent(out.markdown);
  }

  async handleMode(mode: 'converted' | 'raw' | 'hex'): Promise<void> {
    const refObj = this.host.getActiveBinaryRef();
    if (refObj && (mode === 'converted' || mode === 'hex')) {
      await this.renderBinaryView(refObj, mode, mode === 'hex' ? this.host.getActiveHexOffset() : 0);
    }
  }

  async handlePage(offset: number): Promise<void> {
    const refObj = this.host.getActiveBinaryRef();
    if (!refObj) return;
    await this.renderBinaryView(refObj, 'hex', offset);
  }
}
