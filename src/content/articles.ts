export type Language = 'it' | 'en';

export interface ArticleTranslation {
  slug: string;
  title: string;
  description: string;
  category: string;
  markdown: string;
}

export interface Article {
  id: string;
  number: number;
  author: string;
  translations: Record<Language, ArticleTranslation>;
}

const files = import.meta.glob<string>('./**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

// Keep both translations together; the first article is featured on the home page.
export const articles: Article[] = [
  {
    id: 'presence',
    number: 1,
    author: 'Enri',
    translations: {
      it: {
        slug: 'tornare-presenti-nella-propria-vita',
        title: 'Tornare presenti nella propria vita',
        description: 'Ritrovare attenzione per ciò che viviamo, anche mentre il futuro è ancora da costruire.',
        category: 'Consapevolezza',
        markdown: files['./Tornare_presenti_nella_propria_vita.md'],
      },
      en: {
        slug: 'returning-to-presence-in-our-own-lives',
        title: 'Returning to presence in our own lives',
        description: 'Rediscovering attention for what we are experiencing, even while the future is still taking shape.',
        category: 'Awareness',
        markdown: files['./en/Returning_to_presence.md'],
      },
    },
  },
  {
    id: 'day-boundaries',
    number: 2,
    author: 'Enri',
    translations: {
      it: {
        slug: 'come-cominciamo-come-ci-fermiamo',
        title: 'Come iniziamo, come finiamo: dare attenzione ai confini della giornata',
        description: 'I gesti prima di dormire e al risveglio possono diventare occasioni per prenderci cura del riposo e tornare presenti.',
        category: 'Benessere quotidiano',
        markdown: files['./Come_cominciamo_come_ci_fermiamo.md'],
      },
      en: {
        slug: 'how-we-begin-how-we-end',
        title: 'How we begin, how we end: paying attention to the edges of the day',
        description: 'The things we do before sleep and when we wake can become opportunities to care for our rest and return to presence.',
        category: 'Everyday well-being',
        markdown: files['./en/Beginning_and_ending_the_day.md'],
      },
    },
  },
];

export function readingTime(markdown: string): number {
  return Math.ceil(markdown.split(/\s+/).length / 200);
}
