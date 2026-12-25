/**
 * Listino FutureCraft. I prezzi stanno tutti qui:
 * price = null  -> sul sito compare "Su preventivo".
 * price = 'da €300' (testo libero) -> compare così com'è.
 */
export type Price = string | null;

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  price: Price;
  period?: string;
  features: string[];
  highlight?: boolean;
}

export interface SingleService {
  id: string;
  name: string;
  description: string;
  includes: string[];
  price: Price;
  unit?: string;
}

/* ---------- MANAGEMENT: ci occupiamo noi di tutto, ogni mese ---------- */
export const managementPlans: Plan[] = [
  {
    id: 'organic',
    name: 'Organic',
    tagline: 'Crescita naturale e costante',
    price: null,
    period: '/mese',
    features: [
      'Strategia personalizzata e referente dedicato',
      'Immagine coordinata e grafiche',
      'Social e contenuti illimitati: reel, foto, grafiche',
      'Riprese in sede e montaggio',
      'Report dei risultati',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    tagline: 'Tutto Organic, con il turbo',
    price: null,
    period: '/mese',
    highlight: true,
    features: [
      'Tutto il piano Organic',
      'Gestione presenza online (Google, recensioni)',
      'Shooting foto e video professionale',
      'Comparse o frontman nei video',
      'Boost: visibilità amplificata con campagne',
      'Incontri periodici per pianificare i passi successivi',
    ],
  },
  {
    id: 'su-misura',
    name: 'Su misura',
    tagline: 'Per gruppi, più sedi e nuovi brand',
    price: null,
    features: [
      'Team, quantità e ritmo decisi insieme',
      'Più brand, sedi o mercati',
      'Produzioni ed eventi dedicati',
      'Sito, e-commerce o app inclusi',
    ],
  },
];

/* ---------- CONSULENZA: ti diamo la direzione, il lavoro lo fa il tuo team ---------- */
export const consultingPlans: Plan[] = [
  {
    id: 'analisi',
    name: 'Analisi',
    tagline: 'Una fotografia chiara di dove sei',
    price: null,
    features: [
      'Analisi di immagine, presenza online, social e strumenti',
      'Confronto con la concorrenza',
      'Lista di interventi in ordine di priorità',
    ],
  },
  {
    id: 'strategia',
    name: 'Strategia',
    tagline: 'Il piano da seguire, passo per passo',
    price: null,
    highlight: true,
    features: [
      'Tutto quello che c’è in Analisi',
      'Piano d’azione su tutti gli ambiti',
      'Priorità, tempi e budget per ogni passo',
      'Incontro di presentazione in sede',
    ],
  },
  {
    id: 'affiancamento',
    name: 'Affiancamento',
    tagline: 'Accompagniamo il tuo team nel percorso',
    price: null,
    period: '/mese',
    features: [
      'Incontri periodici con il tuo team',
      'Revisione di materiali, contenuti e scelte',
      'Formazione su comunicazione e strumenti digitali',
    ],
  },
];

/* ---------- SERVIZI SINGOLI: anche senza abbonamento ---------- */
export const singleServices: SingleService[] = [
  {
    id: 'presenza-online',
    name: 'Gestione presenza online',
    description: 'Tutto quello che compare quando qualcuno cerca la tua azienda su Google e sulle mappe.',
    includes: ['Scheda Google Business', 'Foto, orari e informazioni sempre aggiornati', 'Risposte alle recensioni', 'Profili social coerenti'],
    price: null,
  },
  {
    id: 'comparse',
    name: 'Comparse e frontman',
    description: 'Non vuoi parlare nei video? Mettiamo noi le persone: comparse per le scene o un volto che presenta per te.',
    includes: ['Comparse per scene di vita nel locale', 'Frontman che parla e presenta', 'Casting adatto al tuo pubblico'],
    price: null,
    unit: '/giornata',
  },
  {
    id: 'shooting',
    name: 'Shooting foto e video',
    description: 'Una giornata di produzione nella tua attività: prodotti, piatti, capi, ambienti e persone.',
    includes: ['Foto e video professionali', 'Montaggio e colore', 'File pronti per social, sito e stampa'],
    price: null,
  },
  {
    id: 'sviluppo',
    name: 'Sviluppo e programmazione',
    description: 'Siti, e-commerce, app e gestionali fatti su misura, veloci e trovabili su Google.',
    includes: ['Siti vetrina ed e-commerce', 'App web e per totem', 'Gestionali e automazioni'],
    price: null,
  },
  {
    id: 'tour-virtuali',
    name: 'Tour virtuali',
    description: 'Il cliente entra nella tua attività dal telefono, prima ancora di venirci.',
    includes: ['Riprese a 360° degli ambienti', 'Tour da mettere su sito e Google', 'Punti informativi dentro il tour'],
    price: null,
  },
  {
    id: 'brand',
    name: 'Brand identity e grafica',
    description: 'Logo, menù, locandine, biglietti e video per gli schermi del locale.',
    includes: ['Logo e immagine coordinata', 'Menù cartacei e per TV', 'Locandine e grafiche per eventi'],
    price: null,
  },
];

export const priceLabel = (p: Price) => p ?? 'Su preventivo';
