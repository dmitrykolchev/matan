import './index.css';
import './components/viewer/app-viewer';
import { store } from './state/store';

// the saved theme is applied before the first paint, so the app starts in the
// persisted BusinessUI theme with all tokens set; without a pinned theme the
// appearance follows the OS setting, also after the first paint
store.loadFromStorage();
store.applyThemeAndCustomization();
store.watchSystemTheme();
