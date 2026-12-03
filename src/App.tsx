import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { articles, readingTime, type Article, type Language } from './content/articles';
import { copy } from './copy';
import { pageHref, resolvePage } from './routes';

type Localized = { language: Language };

function ThemeToggle({ language }: Localized) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem('una-pausa-theme'); } catch { /* Storage may be disabled. */ }
      const next = saved === 'dark' || (saved !== 'light' && preference.matches);
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
      setDark(next);
    };
    sync();
    preference.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      preference.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  const label = language === 'it'
    ? (dark ? 'Passa al tema chiaro' : 'Passa al tema scuro')
    : (dark ? 'Switch to light mode' : 'Switch to dark mode');
  return (
    <button className="theme-toggle" type="button" aria-label={label} title={label} onClick={() => {
      const next = !dark;
      document.documentElement.dataset.theme = next ? 'dark' : 'light';
      try { localStorage.setItem('una-pausa-theme', next ? 'dark' : 'light'); } catch { /* Keep the choice for this page. */ }
      setDark(next);
    }}>
      <svg className="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z" /></svg>
      <svg className="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
    </button>
  );
}

function Artwork({ language, small = false, theme }: Localized & { small?: boolean; theme?: string }) {
  if (theme === 'love') {
    return (
      <div className="artwork small artwork-love" aria-hidden="true">
        <div className="love-orbit orbit-one" />
        <div className="love-orbit orbit-two" />
        <div className="love-heart"><span /><span /></div>
        <div className="love-ground" />
      </div>
    );
  }

  if (theme === 'presence') {
    return (
      <div className="artwork small artwork-presence" aria-hidden="true">
        <div className="presence-glow" />
        <div className="water-ring water-ring-outer" />
        <div className="water-ring water-ring-middle" />
        <div className="water-ring water-ring-inner" />
        <div className="presence-leaf"><span /></div>
        <div className="presence-reflection" />
      </div>
    );
  }

  if (theme === 'day-boundaries') {
    return (
      <div className="artwork small artwork-day" aria-hidden="true">
        <div className="day-dawn" />
        <div className="day-sun" />
        <div className="day-moon" />
        <div className="day-star star-one" />
        <div className="day-star star-two" />
        <div className="day-star star-three" />
        <div className="day-horizon horizon-far" />
        <div className="day-horizon horizon-near" />
        <div className="day-path" />
      </div>
    );
  }

  return (
    <div className={`artwork ${small ? 'small' : ''}`} aria-hidden="true">
      <div className="sun" />
      <div className="ripple r1" />
      <div className="ripple r2" />
      <div className="ripple r3" />
      <div className="hill h1" />
      <div className="hill h2" />
      <span className="art-caption">{copy[language].artCaption}</span>
    </div>
  );
}

function ArticleCard({ article, language }: Localized & { article: Article }) {
  const t = copy[language];
  const content = article.translations[language];

  return (
    <a className="article-card" href={pageHref(language, 'reading', article)}>
      <Artwork language={language} small theme={article.id} />
      <div className="card-copy">
        <p className="eyebrow">{t.article} {String(article.number).padStart(2, '0')} · {content.category}</p>
        <h3>{content.title}</h3>
        <p>{content.description}</p>
        <span className="meta">
          {t.by} {article.author} <span>·</span> {readingTime(content.markdown)} {t.minutes}
        </span>
        <span className="text-link">{t.read}</span>
      </div>
    </a>
  );
}

function Home({ language }: Localized) {
  const t = copy[language];

  return (
    <>
      <section className="hero hero-entrance">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            <span className="hero-title-line">{t.heroTitle}</span>
            <em>{t.heroEmphasis}</em>
          </h1>
          <p className="intro">{t.description}</p>
          <a className="button" href={pageHref(language, 'reading', articles[0])}>
            {t.explore}
          </a>
          <p className="hero-note">{t.heroNote}</p>
        </div>
        <Artwork language={language} />
      </section>

      <section className="featured">
        <div className="section-heading">
          <div>
            <h2>{t.featured}</h2>
            <p className="section-intro">{t.featuredIntro}</p>
          </div>
          <a className="text-link" href={pageHref(language, 'articles')}>
            {t.allArticles}
          </a>
        </div>
        <div className="home-articles">
          {articles.map(article => (
            <ArticleCard article={article} language={language} key={article.id} />
          ))}
        </div>
      </section>

      <section className="manifesto">
        <p className="eyebrow">{t.project}</p>
        <h2>{t.manifestoTitle}<br />{t.manifestoEnd}</h2>
        <p>{t.manifesto}</p>
        <a className="text-link" href={pageHref(language, 'project')}>
          {t.meetProject}
        </a>
      </section>
    </>
  );
}

function ArticleList({ language }: Localized) {
  const t = copy[language];

  return (
    <section className="listing">
      <p className="eyebrow">{t.notebook}</p>
      <h1>{t.listTitle}<br /><em>{t.listEmphasis}</em></h1>
      <p className="intro">{t.listIntro}</p>
      <div className="list-label">
        <span>{t.allReflections}</span>
        <span>{articles.length} {articles.length === 1 ? t.article : t.articlesPlural}</span>
      </div>
      {articles.map(article => (
        <ArticleCard article={article} language={language} key={article.id} />
      ))}
    </section>
  );
}

function Reading({ article, language }: Localized & { article: Article }) {
  const t = copy[language];
  const content = article.translations[language];
  const sections = [...content.markdown.matchAll(/^##\s+(.+)$/gm)].map((match, index) => ({
    title: match[1],
    id: `section-${index + 1}`,
    line: content.markdown.slice(0, match.index).split('\n').length,
  }));
  const [active, setActive] = useState('');
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const header = document.querySelector('.site-header');
      const headerHeight = header?.getBoundingClientRect().height ?? 100;
      document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
      const tocHeight = window.innerWidth <= 1100
        ? (document.querySelector('.toc-toggle')?.getBoundingClientRect().height ?? 40) + 16 : 0;
      const threshold = headerHeight + tocHeight + 32;
      let current = '';
      for (const section of sections) {
        if ((document.getElementById(section.id)?.getBoundingClientRect().top ?? Infinity) <= threshold) {
          current = section.id;
        }
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections.at(-1)?.id ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    const header = document.querySelector('.site-header');
    if (header) observer.observe(header);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.documentElement.style.removeProperty('--header-height');
    };
  }, [content.markdown]);
  const indexLabel = language === 'it' ? 'In questo articolo' : 'In this article';

  return (
    <div className="reading-layout">
      <nav className={`article-toc${expanded ? ' is-expanded' : ''}`} aria-label={indexLabel}>
        <p className="toc-label">{indexLabel}</p>
        <button className="toc-toggle" type="button" aria-expanded={expanded} aria-controls="article-sections" onClick={() => setExpanded(!expanded)}>
          <span>{sections.find(section => section.id === active)?.title ?? indexLabel}</span>
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <ol id="article-sections">
          {sections.map(section => (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined} onClick={() => setExpanded(false)}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>
    <article className="reading">
      <a className="text-link back" href={pageHref(language, 'articles')}>
        {t.allReflections}
      </a>
      <header className="reading-header">
        <p className="eyebrow">{t.article} {String(article.number).padStart(2, '0')} · {content.category}</p>
        <h1>{content.title}</h1>
        <p className="meta">
          {t.by} {article.author} <span>·</span> {readingTime(content.markdown)} {t.minutes}
        </p>
      </header>
      <div className="prose">
        <ReactMarkdown
          components={{
            h1: ({ children }) => <h2 className="original-title">{children}</h2>,
            h2: ({ children, node }) => <h2 id={sections.find(section => section.line === node?.position?.start.line)?.id}>{children}</h2>,
            strong: ({ children }) => (
              <strong className={article.id === 'presence' && String(children) === 'dentro e intorno a me?' ? 'presence-highlight' : undefined}>
                {children}
              </strong>
            ),
          }}
        >
          {content.markdown}
        </ReactMarkdown>
      </div>
      <div className="reading-end">
        <span className="pause-symbol" aria-hidden="true">Ⅱ</span>
        <p>{t.thanks}</p>
        <a className="text-link" href={pageHref(language, 'articles')}>{t.back}</a>
      </div>
    </article>
    </div>
  );
}

function Project({ language }: Localized) {
  const t = copy[language];

  return (
    <section className="project">
      <p className="eyebrow">{t.project}</p>
      <h1>{t.projectTitle}<br /><em>{t.projectEmphasis}</em></h1>
      <p className="intro">{t.projectIntro}</p>
      <div className="project-body">
        <span className="project-mark" aria-hidden="true">Ⅱ</span>
        <div>
          <h2>{t.hello}</h2>
          <p>{t.bio}</p>
          <p>{t.bioMore}</p>

          <h2>{t.growing}</h2>
          <p>{t.approach}</p>
          <a className="text-link" href={pageHref(language, 'reading', articles[0])}>
            {t.first}
          </a>
        </div>
      </div>
    </section>
  );
}

export function App({ pathname }: { pathname: string }) {
  const { language, view, article } = resolvePage(pathname);
  const t = copy[language];

  return (
    <>
      <a className="skip-link" href="#main-content">{t.skip}</a>

      <header className="site-header">
        <a className="brand" href={pageHref(language, 'home')} aria-label="Una pausa, home">
          <span className="brand-mark" aria-hidden="true">Ⅱ</span>
          una pausa<span className="brand-period">.</span>
        </a>
        <div className="header-controls">
          <nav aria-label={t.navigation}>
            <a href={pageHref(language, 'home')} aria-current={view === 'home' ? 'page' : undefined}>
              {t.home}
            </a>
            <a
              href={pageHref(language, 'articles')}
              aria-current={view === 'articles' || view === 'reading' ? 'page' : undefined}
            >
              {t.articles}
            </a>
            <a href={pageHref(language, 'project')} aria-current={view === 'project' ? 'page' : undefined}>
              {t.project}
            </a>
          </nav>
          <div className="appearance-controls">
          <nav className="language-switch" aria-label={t.language}>
            <a
              href={pageHref('it', view, article)}
              hrefLang="it"
              lang="it"
              aria-label="Italiano"
              aria-current={language === 'it' ? 'true' : undefined}
            >
              IT
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={pageHref('en', view, article)}
              hrefLang="en"
              lang="en"
              aria-label="English"
              aria-current={language === 'en' ? 'true' : undefined}
            >
              EN
            </a>
          </nav>
          <ThemeToggle language={language} />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {view === 'home' ? (
          <Home language={language} />
        ) : view === 'articles' ? (
          <ArticleList language={language} />
        ) : view === 'project' ? (
          <Project language={language} />
        ) : view === 'reading' && article ? (
          <Reading article={article} language={language} />
        ) : (
          <section className="not-found">
            <h1>{t.missing}</h1>
            <p>{t.missingText}</p>
            <a className="button" href={pageHref(language, 'home')}>{t.backHome}</a>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <a className="brand" href={pageHref(language, 'home')}>una pausa.</a>
        <p>{t.tagline}</p>
        <span>{t.credit}</span>
      </footer>
    </>
  );
}
