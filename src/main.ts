import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import InstallerWizard from './components/InstallerWizard.vue';
import './assets/style.css';

// Detect installer mode either via URL query (e.g., "?mode=installer")
// or via Vite env variable VITE_INSTALLER (set to "true" when running the installer script).
const url = new URL(window.location.href);
const isInstaller =
  url.searchParams.get('mode') === 'installer' ||
  import.meta.env.VITE_INSTALLER === 'true';

const app = createApp(isInstaller ? InstallerWizard : App);
const pinia = createPinia();
app.use(pinia);
app.mount('#app');
