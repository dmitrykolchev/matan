// Demo books of the repository: the folder examples/ of
// https://github.com/dmitrykolchev/matan holds one subfolder per book, each with
// the book marker (toc.yaml / contents.md) in its root. The app asks the reader on
// first launch to import them; the download reuses the GitHub machinery of the
// open-book dialog (Trees API listing + raw file fetch + save_book writing).

import { fetchBookFiles, fetchBookFolder, fetchRepoInfo } from './github';
import type { BookFileRef } from './github';
import { saveBook } from './api';

export const DEMO_TARGET = { owner: 'dmitrykolchev', repo: 'matan' };
export const DEMO_FOLDER = 'examples';

export interface DemoBook {
  name: string;
  root: string;
  written: number;
}

// the book folders under examples/: subfolders whose root carries the marker;
// loose files at the folder root (README.md, archives) are not books
export function groupDemoBooks(files: BookFileRef[]): Map<string, BookFileRef[]> {
  const groups = new Map<string, BookFileRef[]>();
  for (const file of files) {
    const parts = file.rel.split('/');
    if (parts.length < 2) continue;
    const book = parts[0];
    const list = groups.get(book) ?? [];
    list.push({ ...file, rel: parts.slice(1).join('/') });
    groups.set(book, list);
  }
  const books = new Map<string, BookFileRef[]>();
  for (const [name, list] of groups) {
    if (list.some((f) => f.rel === 'toc.yaml' || f.rel === 'toc.yml' || f.rel === 'contents.md')) {
      books.set(name, list);
    }
  }
  return books;
}

// download every demo book of the repository folder into the library; progress is
// reported once per fetched file over all books
export async function loadDemoBooks(
  onProgress: (done: number, total: number, rel: string) => void
): Promise<DemoBook[]> {
  const ref = (await fetchRepoInfo(DEMO_TARGET)).defaultBranch;
  const folder = await fetchBookFolder(DEMO_TARGET, ref, DEMO_FOLDER);
  const books = groupDemoBooks(folder.files);
  const total = folder.files.filter((f) => f.rel.includes('/')).length;
  const out: DemoBook[] = [];
  let done = 0;
  for (const [name, files] of books) {
    const content = await fetchBookFiles(files, (d) => {
      onProgress(done + d, total, name + '/' + files[d - 1].rel);
    });
    done += files.length;
    const res = await saveBook(name, content);
    if (!res.ok) throw new Error(`книга «${name}» не записана (${res.message ?? 'save failed'})`);
    out.push({ name: res.name ?? name, root: res.root ?? '', written: res.written ?? content.length });
  }
  return out;
}
