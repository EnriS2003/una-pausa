import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { legacyDestination, pageMetadata, resolvePage } from './routes';
import './styles.css';

const legacyPath = legacyDestination(window.location.hash);

if (legacyPath) {
  window.location.replace(legacyPath);
} else {
  const pathname = window.location.pathname;
  const page = resolvePage(pathname);
  const metadata = pageMetadata(page);
  document.documentElement.lang = page.language;
  document.title = metadata.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);

  const root = document.getElementById('root')!;
  const app = (
    <React.StrictMode>
      <App pathname={pathname} />
    </React.StrictMode>
  );

  // Production pages already contain HTML; development renders in the browser.
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}
