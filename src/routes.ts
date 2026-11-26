import { articles, type Article, type Language } from './content/articles';
import { copy } from './copy';

export const languages: Language[] = ['it', 'en'];
export type View = 'home' | 'articles' | 'project' | 'reading' | 'missing';
export interface Page {
  language: Language;
  view: View;
  article?: Article;
}

const segments = {
  it: { articles: 'articoli', project: 'il-progetto' },
  en: { articles: 'articles', project: 'about' },
};

export function pageHref(language: Language, view: View, article?: Article): string {
  const base = `/${language}/`;
  if (view === 'articles') return `${base}${segments[language].articles}/`;
  if (view === 'project') return `${base}${segments[language].project}/`;
  if (view === 'reading' && article) {
    return `${base}${segments[language].articles}/${article.translations[language].slug}/`;
  }
  return base;
}

export function resolvePage(pathname: string): Page {
  const parts = pathname.split('/').filter(Boolean);
  const language = parts[0] === 'en' ? 'en' : 'it';
  if (parts.length === 0) return { language, view: 'home' };
  if (!languages.includes(parts[0] as Language)) return { language, view: 'missing' };
  if (parts.length === 1) return { language, view: 'home' };
  if (parts.length === 2 && parts[1] === segments[language].project) {
    return { language, view: 'project' };
  }
  if (parts[1] === segments[language].articles) {
    if (parts.length === 2) return { language, view: 'articles' };
    const article = articles.find(item => item.translations[language].slug === parts[2]);
    if (parts.length === 3 && article) return { language, view: 'reading', article };
  }
  return { language, view: 'missing' };
}

// Preserve links shared before language-specific paths were introduced.
export function legacyDestination(hash: string): string | undefined {
  if (!hash.startsWith('#/')) return undefined;
  const path = hash.slice(1).replace(/\/+$/, '') || '/';
  if (path === '/') return '/it/';
  const page = resolvePage(`/it${path}`);
  return page.view === 'missing' ? undefined : pageHref('it', page.view, page.article);
}

export function allPaths(): string[] {
  return languages.flatMap(language => [
    pageHref(language, 'home'),
    pageHref(language, 'articles'),
    pageHref(language, 'project'),
    ...articles.map(article => pageHref(language, 'reading', article)),
  ]);
}

export function pageMetadata(page: Page) {
  const t = copy[page.language];
  const translation = page.article?.translations[page.language];
  const title = translation?.title ?? (
    page.view === 'articles' ? t.articles :
    page.view === 'project' ? t.project :
    page.view === 'missing' ? t.missing : t.homeTitle
  );
  return {
    title: `${title} — Una pausa`,
    description: translation?.description ?? t.description,
  };
}
