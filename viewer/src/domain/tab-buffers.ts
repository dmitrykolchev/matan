export interface TabDocBuffer {
  file: string;
  label: string;
  content: string;
  savedContent: string;
  dirty: boolean;
  external?: boolean;
  draft?: boolean;
  localOnly?: boolean;
}

export function setTabBuffer(
  map: Map<string, TabDocBuffer>,
  entry: TabDocBuffer,
): void {
  const dirty = entry.content !== entry.savedContent;
  if (!dirty && !entry.draft) {
    map.delete(entry.file);
    return;
  }
  map.set(entry.file, { ...entry, dirty });
}

export function deleteTabBuffer(
  map: Map<string, TabDocBuffer>,
  file: string,
): void {
  map.delete(file);
}

/**
 * Clears buffers whose on-disk contents have been replaced by Save As.
 * The source buffer is no longer the active document, and a destination
 * buffer may contain older edits that were overwritten by the saved copy.
 * Saving over the same path is handled by the normal clean-save path instead.
 */
export function clearReplacedTabBuffers(
  map: Map<string, TabDocBuffer>,
  previousFile: string,
  savedFile: string,
): void {
  if (previousFile === savedFile) return;
  if (previousFile) deleteTabBuffer(map, previousFile);
  if (savedFile) deleteTabBuffer(map, savedFile);
}

export function getTabBuffer(
  map: Map<string, TabDocBuffer>,
  file: string,
): TabDocBuffer | undefined {
  return map.get(file);
}

export function isTabFileDirty(
  map: Map<string, TabDocBuffer>,
  file: string,
  activeFile?: string | null,
  activeDirty = false,
): boolean {
  if (activeFile && file === activeFile) return activeDirty;
  return Boolean(map.get(file)?.dirty);
}

export function listDirtyTabBuffers(
  map: Map<string, TabDocBuffer>,
): TabDocBuffer[] {
  const out: TabDocBuffer[] = [];
  for (const buf of map.values()) {
    if (buf.dirty) out.push(buf);
  }
  return out;
}

export function hasAnyDirtyTabBuffer(
  map: Map<string, TabDocBuffer>,
  activeDirty = false,
): boolean {
  if (activeDirty) return true;
  for (const buf of map.values()) {
    if (buf.dirty) return true;
  }
  return false;
}

export function findFirstDirtyTabId(
  tabs: ReadonlyArray<{ id: string }>,
  map: Map<string, TabDocBuffer>,
  activeFile?: string | null,
  activeDirty = false,
): string | null {
  if (activeFile && activeDirty) return activeFile;
  for (const tab of tabs) {
    if (map.get(tab.id)?.dirty) return tab.id;
  }
  for (const [file, buf] of map.entries()) {
    if (buf.dirty) return file;
  }
  return null;
}
