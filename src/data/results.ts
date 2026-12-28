/**
 * Risultati veri dei clienti, letti dai profili pubblici Instagram e TikTok
 * (28 dicembre 2026): somma di tutti i reel Instagram e dei video TikTok del profilo,
 * arrotondata per difetto. Facebook non è compreso.
 * Non gonfiare i numeri: ogni scheda apre il video più visto.
 */
export interface Result {
  client: string;
  sector: string;
  /** Numero grande mostrato sulla scheda */
  value: string;
  label: string;
  /** Riga in più: contesto vero (follower, prima/dopo) */
  note?: string;
  platform: 'Instagram' | 'TikTok' | 'Instagram + TikTok';
  url: string;
  handle: string;
}

const ig = (code: string) => `https://www.instagram.com/reel/${code}/`;
const tt = (user: string, id: string) => `https://www.tiktok.com/@${user}/video/${id}`;

export const results: Result[] = [
  {
    client: 'Chéri Lingerie',
    sector: 'Moda · Intimo',
    value: '11,7 Mln',
    label: 'visualizzazioni complessive',
    note: 'Un reel da 3,1 milioni e un video TikTok vicino al milione: 964.000',
    platform: 'Instagram + TikTok',
    url: ig('DaU-ZSfRTfX'),
    handle: 'cheri.lingerie_',
  },
  {
    client: 'Agriturismo Le Vigne',
    sector: 'Agriturismo',
    value: '6 Mln',
    label: 'visualizzazioni complessive',
    note: 'Il video più visto è a 496.000 su TikTok',
    platform: 'Instagram + TikTok',
    url: tt('agriturismolevigne', '7544789304883580182'),
    handle: 'agriturismo.levigne',
  },
  {
    client: 'La Rambla',
    sector: 'Pizzeria Ristorante',
    value: '4,3 Mln',
    label: 'visualizzazioni complessive',
    note: 'Il reel più visto è a 136.000',
    platform: 'Instagram + TikTok',
    url: ig('DcqXhsYtWAE'),
    handle: 'la.rambla',
  },
  {
    client: 'La Tana del Lupo',
    sector: 'Pub',
    value: '3,4 Mln',
    label: 'visualizzazioni complessive',
    note: 'Il video più visto è a 233.000 su TikTok',
    platform: 'Instagram + TikTok',
    url: tt('latanadellupo__', '7618567361402014998'),
    handle: 'pub.latanadel.lupo',
  },
  {
    client: 'Hey Dey',
    sector: 'Abbigliamento',
    value: '1,9 Mln',
    label: 'visualizzazioni complessive',
    note: 'Il reel più visto è a 304.000',
    platform: 'Instagram',
    url: ig('DRue3fFCDoO'),
    handle: 'heydey_stores',
  },
  {
    client: 'Mary Fashion',
    sector: 'Abbigliamento donna',
    value: '857K',
    label: 'visualizzazioni complessive',
    note: 'Il reel più visto è a 69.000',
    platform: 'Instagram + TikTok',
    url: ig('Dgm9KNntUiL'),
    handle: 'maryfashion_5.99',
  },
  {
    client: 'Mani in Pasta',
    sector: 'Pasticceria',
    value: '219K',
    label: 'visualizzazioni complessive',
    note: 'Con soli 28 reel, il più visto è a 103.000',
    platform: 'Instagram',
    url: ig('Dd1N9XHsqty'),
    handle: 'maniinpasta.official',
  },
  {
    client: 'Elixir Cocktail Bar',
    sector: 'Cocktail Bar',
    value: '197K',
    label: 'visualizzazioni complessive',
    note: 'Il reel più visto è a 19.000',
    platform: 'Instagram',
    url: ig('DR5LwBUiaUK'),
    handle: 'elixir_cocktailbar',
  },
];

export const resultsNote = 'Somma delle visualizzazioni di tutti i video pubblicati sui profili pubblici dei clienti, letta il 28 dicembre 2026 e arrotondata per difetto. Facebook escluso. Ogni scheda apre il video più visto.';
