import { html, type TemplateResult } from 'lit';
import './viewer-create-book-dialog';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

export const meta: StoryMeta = {
  title: 'Viewer/Create Book Dialog',
  component: 'viewer-create-book-dialog',
  description: 'Wizard for creating a new book (book.yaml, toc.yaml, contents.md, and starter chapters).',
};

export const stories: StoryVariant[] = [
  {
    name: 'With Library Folder',
    render: () => html`
      <viewer-create-book-dialog
        .booksDir="${'/tmp/matan-books'}"
        .books="${[]}"
      ></viewer-create-book-dialog>
    `,
  },
  {
    name: 'Missing Library Folder',
    render: () => html`
      <viewer-create-book-dialog
        .booksDir="${''}"
        .books="${[]}"
      ></viewer-create-book-dialog>
    `,
  },
];
