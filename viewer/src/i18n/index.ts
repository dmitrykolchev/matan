import { SupportedLang } from '../types';
import { ru } from './ru';
import { en } from './en';

// Viewer translation type: the keys used by the copied BusinessUI components
// (app-markdown, app-modal) plus the viewer shell strings.
export interface TranslationType {
  common: {
    close: string;
  };
  markdown: {
    copyCode: string;
    copiedCode: string;
  };
  viewer: {
    appName: string;
    tocTitle: string;
    contentsDoc: string;
    viewMode: string;
    editMode: string;
    save: string;
    saved: string;
    unsaved: string;
    notSaved: string;
    fileSize: string;
    fileMissing: string;
    createFileHint: string;
    zoomOut: string;
    zoomIn: string;
    textSize: string;
    settings: string;
    unsavedTitle: string;
    unsavedText: string;
    saveAndOpen: string;
    discard: string;
    cancel: string;
    openContents: string;
    chapterFile: string;
    loaded: string;
    fileSaved: string;
    saveFailed: string;
    noDocument: string;
    findInText: string;
    openError: string;
    outlineTitle: string;
    rootPrompt: string;
    rootNotSet: string;
    chooseRoot: string;
    rootSet: string;
    bookSwitch: string;
    bookOpened: string;
    bookSwitchFailed: string;
    closeBook: string;
    // markdown editor toolbar (canonical BusinessUI blog editor set) and its tooltips
    editorToolbar: {
      h2: string;
      h3: string;
      h4: string;
      bold: string;
      italic: string;
      code: string;
      codeBlock: string;
      formula: string;
      formulaBlock: string;
      quote: string;
      list: string;
      checklist: string;
      link: string;
      table: string;
      hr: string;
      search: string;
      settings: string;
      lineNumbers: string;
      wordWrap: string;
      tableColumn: string;
      tips: {
        h2: string;
        h3: string;
        h4: string;
        bold: string;
        italic: string;
        code: string;
        codeBlock: string;
        formula: string;
        formulaBlock: string;
        quote: string;
        list: string;
        checklist: string;
        link: string;
        table: string;
        hr: string;
        search: string;
        settings: string;
      };
    };
  };
  settings: {
    title: string;
    subtitle: string;
    theme: string;
    themeDark: string;
    themeDarkDesc: string;
    themeLight: string;
    themeLightDesc: string;
    themeCyberpunk: string;
    themeCyberpunkDesc: string;
    themeMatrix: string;
    themeMatrixDesc: string;
    themeBarbie: string;
    themeBarbieDesc: string;
    themeHighContrast: string;
    themeHighContrastDesc: string;
    baseColorsTitle: string;
    baseColorsDesc: string;
    colorCanvas: string;
    colorSurface: string;
    colorText: string;
    colorAccent: string;
    colorBorder: string;
    basePalettes: string;
    resetThemeColors: string;
    background: string;
    backgroundDesc: string;
    bgDefault: string;
    bgMidnight: string;
    bgObsidian: string;
    bgNordic: string;
    bgForest: string;
    accentColor: string;
    density: string;
    densityComfortable: string;
    densityCompact: string;
    language: string;
    langRu: string;
    langEn: string;
    customBgLabel: string;
    resetDefaults: string;
  };
  library: {
    title: string;
    desc: string;
    folder: string;
    folderPlaceholder: string;
    chooseFolder: string;
    folderNotSet: string;
    import: string;
    importTitle: string;
    repoUrl: string;
    repoPlaceholder: string;
    repoFolder: string;
    repoFolderPlaceholder: string;
    branch: string;
    bookName: string;
    scan: string;
    scanFound: string;
    scanNoBook: string;
    download: string;
    downloading: string;
    downloaded: string;
    failed: string;
    existing: string;
    books: string;
    noBooks: string;
    openBook: string;
    chapters: string;
    current: string;
  };
  viewTexts: {
    settings: {
      accentNames: Record<string, string>;
      darkDesc: string;
      lightDesc: string;
      comfortableDesc: string;
      compactDesc: string;
      langRuDesc: string;
      langEnDesc: string;
    };
  };
}

export function getTranslation(lang: SupportedLang): TranslationType {
  return lang === 'en' ? en : ru;
}
