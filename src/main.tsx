import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing #root application container');
}

if (
  window.location.pathname === '/' &&
  window.location.search === '?v=2' &&
  window.location.hash === '#blog-seo'
) {
  window.history.replaceState(null, '', '/');
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
