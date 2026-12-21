import { html } from 'lit';
import './viewer-converter-bar';

export default {
  title: 'Viewer/ConverterBar',
  component: 'viewer-converter-bar',
};

export const CsvPreview = () => html`
  <viewer-converter-bar
    lang="ru"
    converterLabel="CSV / TSV"
    summary="42 × 6 · ,"
    viewMode="converted"
    .canViewRawText="${true}"
  ></viewer-converter-bar>
`;

export const HexPaged = () => html`
  <viewer-converter-bar
    lang="ru"
    converterLabel="Hex-дамп"
    summary="0x0000..0x1000"
    viewMode="hex"
    .canSwitchHex="${true}"
    .showPaging="${true}"
    .pageOffset="${0}"
    .pageSize="${4096}"
    .totalSize="${65536}"
  ></viewer-converter-bar>
`;
