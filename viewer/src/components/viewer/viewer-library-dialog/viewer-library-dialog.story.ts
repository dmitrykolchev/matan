import { html } from 'lit';
import './viewer-library-dialog';

export default {
  title: 'Viewer/LibraryDialog',
  component: 'viewer-library-dialog',
};

export const AddLibrary = () => html`
  <viewer-library-dialog lang="ru" .open="${true}"></viewer-library-dialog>
`;
