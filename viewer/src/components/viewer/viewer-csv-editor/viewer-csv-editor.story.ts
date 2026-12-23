import { html } from 'lit';
import './viewer-csv-editor';

export const csvEditorStory = {
  id: 'viewer-csv-editor',
  title: 'Viewer / CSV Editor',
  description: 'Interactive CSV/TSV table with live filter, numeric-aware sorting, inline editing, and save event.',
  render: () => html`
    <viewer-csv-editor
      fileName="grades.csv"
      extension=".csv"
      lang="ru"
      .content="${'Студент,Балл,Группа\nИванов,92,А1\nПетров,78,Б2\nСидорова,96,А1\nСмирнов,84,В3'}"
    ></viewer-csv-editor>
  `,
};
