import { renderToString } from 'react-dom/server';
import { App } from './App';
import { allPaths, languages, pageHref, pageMetadata, resolvePage } from './routes';

export { articles } from './content/articles';
export { allPaths, legacyDestination, pageHref, resolvePage } from './routes';

export function renderPage(pathname: string) {
  const page = resolvePage(pathname);
  return {
    html: renderToString(<App pathname={pathname} />),
    language: page.language,
    missing: page.view === 'missing',
    canonical: pageHref(page.language, page.view, page.article),
    alternates: languages.map(language => ({
      language,
      path: pageHref(language, page.view, page.article),
    })),
    ...pageMetadata(page),
  };
}

export const paths = allPaths();
