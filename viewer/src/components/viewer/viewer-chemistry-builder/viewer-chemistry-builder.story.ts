import { html } from 'lit';
import './viewer-chemistry-builder';

export default {
  title: 'Viewer/ChemistryBuilder',
  component: 'viewer-chemistry-builder',
};

export const Default = () => html`
  <viewer-chemistry-builder
    lang="ru"
    .open="${true}"
    initialSpec="# Кофеин\nCN1C=NC2=C1C(=O)N(C(=O)N2C)C"
  ></viewer-chemistry-builder>
`;
