import { listBookMarkdown, readBookFile } from '../../../domain/api';
import { lintBookDocuments, type BookLintIssue } from '../../../domain/book-lint';
import { getAllKatexMacros } from '../../../domain/user-snippets';

export interface LintControllerHost {
  isScanning(): boolean;
  setScanning(scanning: boolean): void;
  setIssues(issues: BookLintIssue[]): void;
  setScopeLabel(label: string): void;
  getRootPath(): string;
  getBookTitle(): string;
  getActiveDoc(): { file: string; label: string; external?: boolean } | null;
  getActiveDocContent(): string;
}

const MAX_LINT_BOOK_FILES = 80;

export class LintController {
  private readonly host: LintControllerHost;

  constructor(host: LintControllerHost) {
    this.host = host;
  }

  async run(): Promise<void> {
    if (this.host.isScanning()) return;
    this.host.setScanning(true);
    try {
      const macros = getAllKatexMacros();
      const files: Array<{ path: string; content: string }> = [];
      const rootPath = this.host.getRootPath();
      const doc = this.host.getActiveDoc();
      if (rootPath && !doc?.external) {
        const mdPaths = await listBookMarkdown();
        for (const p of mdPaths.slice(0, MAX_LINT_BOOK_FILES)) {
          const res = await readBookFile(rootPath, p);
          if (res.ok && res.content !== undefined) {
            files.push({ path: p, content: res.content });
          }
        }
        this.host.setScopeLabel(`${this.host.getBookTitle() || 'Книга'} (${files.length} ф.)`);
      } else if (doc) {
        files.push({ path: doc.file, content: this.host.getActiveDocContent() });
        this.host.setScopeLabel(doc.label);
      } else {
        this.host.setScopeLabel('');
      }
      this.host.setIssues(lintBookDocuments({ files, macros }));
    } catch {
      this.host.setScopeLabel('Ошибка проверки');
    } finally {
      this.host.setScanning(false);
    }
  }
}
