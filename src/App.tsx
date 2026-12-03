import ReactMarkdown from 'react-markdown';
import { articles, readingTime, type Article, type Language } from './content/articles';
import { copy } from './copy';
import { pageHref, resolvePage } from './routes';

type Localized = { language: Language };

function Artwork({ language, small = false, theme }: Localized & { small?: boolean; theme?: string }) {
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

  return (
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
