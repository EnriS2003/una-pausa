import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { paths, renderPage, articles } from '../.dist/ssr/entry-server.js';

const output = resolve('dist');
const template = await readFile(join(output, 'index.html'), 'utf8');
const origin = new URL(process.env.SITE_URL || 'https://cheery-bubblegum-fbb82d.netlify.app').origin;
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// Fail the build if a translation or a unique localized slug is missing.
for (const language of ['it', 'en']) {
  const slugs = new Set();
  for (const article of articles) {
    const translation = article.translations[language];
    if (!translation.markdown?.trim() || slugs.has(translation.slug)) {
      throw new Error(`Missing content or duplicate slug: ${article.id} (${language})`);
    }
    slugs.add(translation.slug);
  }
}

async function writePage(path, file) {
  const page = renderPage(path);
  const head = page.missing
    ? '<meta name="robots" content="noindex"/>'
    : `<link rel="canonical" href="${origin}${page.canonical}"/>` +
      page.alternates.map(alternate => `<link rel="alternate" hreflang="${alternate.language}" href="${origin}${alternate.path}"/>`).join('');
  const html = template
    .replace('lang="it"', `lang="${page.language}"`)
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(page.description)}"/>`)
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
  await mkdir(resolve(file, '..'), { recursive: true });
  await writeFile(file, html);
}

for (const path of paths) {
  await writePage(path, join(output, path, 'index.html'));
}
await writePage('/', join(output, 'index.html'));
await writePage('/it/not-found/', join(output, 'it/404.html'));
await writePage('/en/not-found/', join(output, 'en/404.html'));
await writePage('/not-found/', join(output, '404.html'));
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<url><loc>${escape(origin + path)}</loc></url>`).join('')}</urlset>\n`);
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Generated ${paths.length} localized pages, the home alias, 404 pages, and sitemap.`);
