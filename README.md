# Una pausa

[Italiano](#italiano) | [English](#english)

## Italiano

Sito editoriale bilingue, in italiano e inglese, dedicato alla consapevolezza e al benessere quotidiano. Realizzato con React, TypeScript e Vite.
Il nome del progetto rimane “Una pausa” in entrambe le lingue.

### Avvio

Richiede Node.js 18.0+ (consigliato Node.js 22 LTS) e npm.

```sh
npm install
npm run dev
```

Apri l’indirizzo locale indicato da Vite. La home italiana è `/it/`, quella inglese `/en/`.
Il selettore IT / EN porta alla stessa pagina o allo stesso articolo nell’altra lingua.
L’indirizzo determina la lingua: nessun cookie o reindirizzamento basato sulla lingua del browser.

### Compilazione e pubblicazione

```sh
npm run build
npm run check:pages
npm run preview
```

La build genera in `dist/` una pagina HTML per ogni URL, con testo già leggibile anche senza JavaScript,
`lang`, titolo, descrizione, canonical e collegamenti `hreflang` alle traduzioni. Genera anche sitemap e robots.txt.
Carica l’intera cartella `dist` nella sezione Deploys del progetto Netlify esistente per aggiornare il sito.
Le modifiche locali non vengono pubblicate automaticamente.

Il dominio usato per canonical e sitemap è `https://cheery-bubblegum-fbb82d.netlify.app`.
Se cambi dominio, imposta `SITE_URL` durante la compilazione, ad esempio:

```sh
SITE_URL=https://www.example.com npm run build
```

I link storici con `#/articoli/...` continuano a funzionare tramite reindirizzamento nel browser.
Le nuove pagine usano percorsi reali: `/it/articoli/.../` e `/en/articles/.../`.
La navigazione usa link nativi; ricaricamento, cronologia e apertura in una nuova scheda funzionano normalmente.
Le regole in `public/_redirects` lasciano servire i file esistenti e mostrano una pagina 404 nella lingua corretta
per percorsi non esistenti su Netlify. Su altri hosting usa un server statico con supporto agli indici delle directory.

### Modificare i testi

- `src/copy.ts`: testi dell’interfaccia e presentazione di Enri, separati nelle sezioni `it` ed `en`.
- `src/content/articles.ts`: titoli visibili, descrizioni, categorie e slug di ogni articolo nelle due lingue.
- `src/content/*.md`: articoli italiani; `src/content/en/*.md`: traduzioni inglesi.
- `src/App.tsx`: struttura delle pagine, con indentazione a due spazi.

La copia italiana del primo articolo è conservata integralmente. I collegamenti alle fonti originali sono mantenuti
anche nelle traduzioni. Per modifiche future aggiorna i file dentro `src/content/`.
Il titolo Markdown rimane nel file; in lettura viene mostrato il titolo dal catalogo, evitando un doppione.

### Aggiungere un articolo

1. Crea il testo italiano in `src/content/Nuovo_articolo.md` e la traduzione in `src/content/en/New_article.md`.
2. Aggiungi in `src/content/articles.ts` un oggetto all’array `articles`:

```ts
{
  id: 'new-article',
  author: 'Enri',
  translations: {
    it: {
      slug: 'nuovo-articolo',
      title: 'Nuovo articolo',
      description: 'Una breve presentazione.',
      category: 'Consapevolezza',
      markdown: files['./Nuovo_articolo.md'],
    },
    en: {
      slug: 'new-article',
      title: 'New article',
      description: 'A short introduction.',
      category: 'Awareness',
      markdown: files['./en/New_article.md'],
    },
  },
},
```

La build include automaticamente le due pagine e aggiorna la sitemap. Il primo elemento dell’array è in evidenza
nella home. Il tempo di lettura viene stimato dal testo nella lingua scelta. Servono entrambe le traduzioni;
la build controlla che i testi esistano e che gli slug siano univoci per lingua.

### Struttura tecnica

- `src/main.tsx`: avvio in locale, attivazione dell’HTML compilato e compatibilità con i vecchi link.
- `src/routes.ts`: percorsi, abbinamenti tra lingue e metadati.
- `src/entry-server.tsx` e `scripts/prerender.mjs`: generazione dell’HTML statico usando React, senza server in produzione.
- `scripts/check-pages.mjs`: controlli su pagine compilate, link, traduzioni, fonti, metadati e vecchi URL.
- `src/styles.css`: stile responsive, font di sistema, grafica CSS senza immagini esterne.
- `react-markdown`: rendering dei testi in componenti React; HTML grezzo non abilitato.

Nessuna dipendenza aggiunta per le traduzioni. Nessun analytics, audio o newsletter configurato.

---

## English

A bilingual editorial website in Italian and English, exploring mindfulness and everyday well-being. Built with React, TypeScript, and Vite.
The project name remains “Una pausa” in both languages.

### Getting started

Requires Node.js 18.0+ (Node.js 22 LTS recommended) and npm.

```sh
npm install
npm run dev
```

Open the local URL shown by Vite. The Italian homepage is at `/it/`, and the English homepage is at `/en/`.
The IT / EN switch takes you to the corresponding page or article in the other language.
The URL determines the language, with no cookies or redirects based on browser language.

### Building and deploying

```sh
npm run build
npm run check:pages
npm run preview
```

The build generates an HTML page for each URL in `dist/`, with text readable even without JavaScript,
a `lang` attribute, title, description, canonical URL, and `hreflang` links to translations. It also generates a sitemap and `robots.txt`.
To update the site, upload the entire `dist` folder to the Deploys section of the existing Netlify project.
Local changes are not deployed automatically.

The default domain for canonical URLs and the sitemap is `https://cheery-bubblegum-fbb82d.netlify.app`.
If you change domains, set `SITE_URL` when building, for example:

```sh
SITE_URL=https://www.example.com npm run build
```

Legacy links using `#/articoli/...` continue to work through browser redirects.
New pages use real paths: `/it/articoli/.../` and `/en/articles/.../`.
Navigation uses native links, supporting page reloads, browser history, and opening pages in a new tab.
The rules in `public/_redirects` serve existing files and show a 404 page in the appropriate language
for unknown paths on Netlify. Other hosting providers need a static server that supports directory index files.

### Editing content

- `src/copy.ts`: interface text and Enri’s introduction, organized into `it` and `en` sections.
- `src/content/articles.ts`: display titles, descriptions, categories, and slugs for each article in both languages.
- `src/content/*.md`: Italian articles; `src/content/en/*.md`: English translations.
- `src/App.tsx`: page structure, using two-space indentation.

The original Italian text of the first article is preserved in full. Links to original sources are retained
in the translations as well. For future edits, update the files inside `src/content/`.
The Markdown title stays in the file; the reading page displays the title from the article catalog to avoid duplication.

### Adding an article

1. Create the Italian text in `src/content/Nuovo_articolo.md` and its translation in `src/content/en/New_article.md`.
2. Add an object to the `articles` array in `src/content/articles.ts`:

```ts
{
  id: 'new-article',
  author: 'Enri',
  translations: {
    it: {
      slug: 'nuovo-articolo',
      title: 'Nuovo articolo',
      description: 'Una breve presentazione.',
      category: 'Consapevolezza',
      markdown: files['./Nuovo_articolo.md'],
    },
    en: {
      slug: 'new-article',
      title: 'New article',
      description: 'A short introduction.',
      category: 'Awareness',
      markdown: files['./en/New_article.md'],
    },
  },
},
```

The build automatically includes both pages and updates the sitemap. The first item in the array is featured
on the homepage. Reading time is estimated from the text in the selected language. Both translations are required;
the build checks that the content exists and that slugs are unique within each language.

### Technical structure

- `src/main.tsx`: local startup, hydration of the generated HTML, and legacy link compatibility.
- `src/routes.ts`: routes, language equivalents, and metadata.
- `src/entry-server.tsx` and `scripts/prerender.mjs`: static HTML generation using React, with no production server required.
- `scripts/check-pages.mjs`: checks generated pages, links, translations, source URLs, metadata, and legacy URLs.
- `src/styles.css`: responsive styling, system fonts, and CSS artwork without external images.
- `react-markdown`: renders article text as React components; raw HTML is disabled.

No additional dependencies are used for translations. No analytics, audio, or newsletter is configured.
