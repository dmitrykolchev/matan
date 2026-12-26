// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import { NavHistoryStack } from '../../src/domain/nav-history';
import type { EmptyWorkspaceRecentItem } from '../../src/components/viewer/viewer-empty-workspace/viewer-empty-workspace';

type LibraryRecentViewer = {
  doOpenLibraryFile(libraryId: string, relPath: string, name: string, size: number): Promise<void>;
  buildEmptyWorkspaceRecentItems(): EmptyWorkspaceRecentItem[];
  navHistory: NavHistoryStack;
};

describe('library documents in recent workspace items', () => {
  it('records an opened library document in navigation history', async () => {
    const viewer = new AppViewer() as unknown as LibraryRecentViewer;

    await viewer.doOpenLibraryFile('lib-1', 'docs/picture.png', 'picture.png', 0);

    const entry = viewer.navHistory.getEntries().at(-1);
    expect(entry).toMatchObject({
      kind: 'external',
      file: 'lib:lib-1::docs/picture.png',
      label: 'picture.png',
      targetLabel: 'picture.png',
      source: 'open',
    });
    expect(viewer.buildEmptyWorkspaceRecentItems()[0]).toMatchObject({
      kind: 'library',
      path: 'lib:lib-1::docs/picture.png',
      label: 'picture.png',
    });
  });
});
