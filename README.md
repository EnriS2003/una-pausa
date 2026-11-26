# Una pausa

Sito editoriale in italiano e inglese, realizzato con React, TypeScript e Vite.
Il nome del progetto rimane “Una pausa” in entrambe le lingue.

## Avvio

Richiede Node.js 18.0+ (consigliato Node.js 22 LTS) e npm.

```sh
npm install
npm run dev
```

Apri l’indirizzo locale indicato da Vite. La home italiana è `/it/`, quella inglese `/en/`.
Il selettore IT / EN porta alla stessa pagina o allo stesso articolo nell’altra lingua.
L’indirizzo determina la lingua: nessun cookie o reindirizzamento basato sulla lingua del browser.

## Compilazione e pubblicazione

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

## Modificare i testi

- `src/copy.ts`: testi dell’interfaccia e presentazione di Enri, separati nelle sezioni `it` ed `en`.
- `src/content/articles.ts`: titoli visibili, descrizioni, categorie e slug di ogni articolo nelle due lingue.
- `src/content/*.md`: articoli italiani; `src/content/en/*.md`: traduzioni inglesi.
- `src/App.tsx`: struttura delle pagine, con indentazione a due spazi.

La copia italiana del primo articolo è conservata integralmente. I collegamenti alle fonti originali sono mantenuti
anche nelle traduzioni. Per modifiche future aggiorna i file dentro `src/content/`.
Il titolo Markdown rimane nel file; in lettura viene mostrato il titolo dal catalogo, evitando un doppione.

## Aggiungere un articolo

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

## Struttura tecnica

- `src/main.tsx`: avvio in locale, attivazione dell’HTML compilato e compatibilità con i vecchi link.
- `src/routes.ts`: percorsi, abbinamenti tra lingue e metadati.
- `src/entry-server.tsx` e `scripts/prerender.mjs`: generazione dell’HTML statico usando React, senza server in produzione.
- `scripts/check-pages.mjs`: controlli su pagine compilate, link, traduzioni, fonti, metadati e vecchi URL.
- `src/styles.css`: stile responsive, font di sistema, grafica CSS senza immagini esterne.
- `react-markdown`: rendering dei testi in componenti React; HTML grezzo non abilitato.

Nessuna dipendenza aggiunta per le traduzioni. Nessun analytics, audio o newsletter configurato.
