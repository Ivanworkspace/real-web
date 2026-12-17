/**
 * Risultati veri dei clienti, letti dai profili pubblici Instagram e TikTok
 * (dicembre 2026, stessi dati del PDF "FutureCraft_risultati_clienti").
 * Non gonfiare i numeri: ogni scheda ha il link al video.
 */
export interface Result {
  client: string;
  sector: string;
  /** Numero grande mostrato sulla scheda */
  value: string;
  label: string;
  /** Riga in più: contesto vero (follower, prima/dopo) */
  note?: string;
  platform: 'Instagram' | 'TikTok';
  url: string;
  handle: string;
}

const ig = (code: string) => `https://www.instagram.com/reel/${code}/`;
const tt = (user: string, id: string) => `https://www.tiktok.com/@${user}/video/${id}`;

export const results: Result[] = [
  {
    client: 'Chéri Lingerie',
    sector: 'Moda · Intimo',
    value: '3,1 Mln',
    label: 'visualizzazioni su un solo reel',
    note: 'Il video più visto che abbiamo prodotto finora',
    platform: 'Instagram',
    url: ig('DaU-ZSfRTfX'),
    handle: 'cheri.lingerie_',
  },
  {
    client: 'Agriturismo Le Vigne',
    sector: 'Agriturismo',
    value: '495K',
    label: 'visualizzazioni su TikTok',
    note: 'Tre video oltre le 250.000 visualizzazioni',
    platform: 'TikTok',
    url: tt('agriturismolevigne', '7544789304883580182'),
    handle: 'agriturismo.levigne',
  },
  {
    client: 'Hey Dey',
    sector: 'Abbigliamento',
    value: '304K',
    label: 'visualizzazioni su un reel',
    note: 'Tre reel tra 243.000 e 304.000',
    platform: 'Instagram',
    url: ig('DRue3fFCDoO'),
    handle: 'heydey_stores',
  },
  {
    client: 'La Tana del Lupo',
    sector: 'Pub',
    value: '233K',
    label: 'visualizzazioni su TikTok',
    note: 'E 148.000 sullo stesso format su Instagram',
    platform: 'TikTok',
    url: tt('latanadellupo__', '7618567361402014998'),
    handle: 'pub.latanadel.lupo',
  },
  {
    client: 'La Rambla',
    sector: 'Pizzeria Ristorante',
    value: '136K',
    label: 'visualizzazioni su un reel',
    note: 'Tre reel sopra le 128.000',
    platform: 'Instagram',
    url: ig('DcqXhsYtWAE'),
    handle: 'la.rambla',
  },
  {
    client: 'Mani in Pasta',
    sector: 'Pasticceria',
    value: '102K',
    label: 'visualizzazioni su un reel',
    note: 'Con un profilo di poco più di 300 follower',
    platform: 'Instagram',
    url: ig('Dd1N9XHsqty'),
    handle: 'maniinpasta.official',
  },
  {
    client: "L'Oro Verde di Patierno",
    sector: 'Olio extravergine',
    value: '18,4K',
    label: 'visualizzazioni su un reel',
    note: 'Con un profilo appena aperto, sotto i 100 follower',
    platform: 'Instagram',
    url: ig('Df661l6u1LB'),
    handle: 'oroverdedipatierno',
  },
  {
    client: 'Stile Libero',
    sector: 'Abbigliamento uomo',
    value: '×9',
    label: 'le visualizzazioni, nel reel migliore',
    note: 'Da 1.100–1.500 a 5.000–13.600 a reel, in pochi giorni',
    platform: 'Instagram',
    url: ig('Dgmm3YIHHhw'),
    handle: 'stileliberofurio',
  },
];

export const resultsNote = 'Visualizzazioni lette dai profili pubblici Instagram e TikTok a dicembre 2026. Ogni numero ha il link al video.';
