import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { allPaths, articles, legacyDestination, pageHref, renderPage, resolvePage } from '../.dist/ssr/entry-server.js';

const paths = allPaths();
assert.equal(new Set(paths).size, paths.length, 'Localized paths must be unique');

for (const path of paths) {
  const page = resolvePage(path);
  const html = await readFile(`dist${path}index.html`, 'utf8');
  assert.match(html, new RegExp(`<html lang="${page.language}">`));
  assert.ok(html.includes('<link rel="canonical"'));
  assert.ok(html.includes('hreflang="it"') && html.includes('hreflang="en"'));
  assert.ok(!html.includes('href="#/'), 'Generated pages must use real paths');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, 'Each page needs one visible main title');
  for (const match of html.matchAll(/href="(\/[^"#]*)"/g)) {
    if (match[1].startsWith('/assets/') || match[1] === '/favicon.svg') continue;
    assert.ok(paths.includes(match[1]), `Broken internal link: ${match[1]} on ${path}`);
  }
  for (const language of ['it', 'en']) {
    const equivalent = pageHref(language, page.view, page.article);
    const target = resolvePage(equivalent);
    assert.equal(target.language, language);
    assert.equal(target.view, page.view);
    assert.equal(target.article?.id, page.article?.id, 'Language changes must preserve the article');
    assert.ok(html.includes(`href="${equivalent}"`));
  }
}

for (const article of articles) {
  const links = language => [...article.translations[language].markdown.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(match => match[1]);
  assert.deepEqual(links('en'), links('it'), `Source links must be preserved: ${article.id}`);
  const oldLink = `#/articoli/${article.translations.it.slug}`;
  assert.equal(legacyDestination(oldLink), pageHref('it', 'reading', article));
  const enHtml = renderPage(pageHref('en', 'reading', article)).html;
  assert.ok(enHtml.includes(article.translations.en.title));
  assert.ok(!enHtml.includes('Leggi la riflessione'));
}
assert.equal(legacyDestination('#/'), '/it/');
assert.equal(legacyDestination('#/articoli'), '/it/articoli/');
assert.equal(legacyDestination('#/il-progetto'), '/it/il-progetto/');
assert.equal(legacyDestination('#main-content'), undefined);
assert.equal(resolvePage('/en/unknown/').view, 'missing');
assert.equal(resolvePage('/it/articoli/unknown/').view, 'missing');
const notFound = await readFile('dist/en/404.html', 'utf8');
assert.ok(notFound.includes('noindex') && notFound.includes('not available'));
console.log(`Verified ${paths.length} pages: links, language equivalents, metadata, source URLs, legacy links, and 404 content.`);
