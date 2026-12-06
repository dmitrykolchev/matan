import './index.css';
import './components/viewer/app-viewer';
import { store } from './state/store';

// the saved theme is applied before the first paint, so the app starts in the
// persisted BusinessUI theme with all tokens set
store.loadFromStorage();
store.applyThemeAndCustomization();
