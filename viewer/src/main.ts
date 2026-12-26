import './index.css';
import './components/viewer/app-viewer';
import { store } from './state/store';

// Apply the saved or default theme before the first paint. Explicit user choices
// remain pinned; the default is Cyberpunk with the Chrome Violet palette.
store.loadFromStorage();
store.applyThemeAndCustomization();
