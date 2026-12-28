export type ClientCategory = 'Ristorazione' | 'Moda & Bellezza' | 'Eventi' | 'Attività & Servizi';

export interface Client {
  name: string;
  sector: string;
  category: ClientCategory;
  logo: string;
  /** Colore di sfondo della tessera, scelto sul colore del brand */
  bg: string;
  /** 'cover' = immagine quadrata che riempie la tessera (foto profilo, loghi su fondo pieno) */
  fit?: 'contain' | 'cover';
  /** Padding interno per i loghi in 'contain' (percentuale) */
  pad?: number;
}

/** Clienti seguiti in tutto (i loghi qui sotto sono solo una parte) */
export const CLIENTI_TOTALI = 100;

const L = (file: string) => `/images/clients/v2/${file}`;

export const clients: Client[] = [
  { name: 'El Rico', sector: 'Ristorante', category: 'Ristorazione', logo: L('el-rico.webp'), bg: '#0b0b0b', pad: 18 },
  { name: 'Boccon Divino', sector: 'Ristorante Pizzeria', category: 'Ristorazione', logo: L('boccon-divino.webp'), bg: '#13213a', pad: 12 },
  { name: 'La Rambla', sector: 'Pizzeria Ristorante', category: 'Ristorazione', logo: L('la-rambla.webp'), bg: '#1d1712', pad: 14 },
  { name: 'Sartanella', sector: 'Trattoria Pizzeria', category: 'Ristorazione', logo: L('sartanella.webp'), bg: '#f3e6cc', pad: 10 },
  { name: 'Elixir Cocktail Bar', sector: 'Cocktail Bar', category: 'Ristorazione', logo: L('elixir.webp'), bg: '#0f2a22', fit: 'cover' },
  { name: 'La Tana del Lupo', sector: 'Pub', category: 'Ristorazione', logo: L('tana-del-lupo.webp'), bg: '#2a1a10', fit: 'cover' },
  { name: 'Agriturismo Le Vigne', sector: 'Agriturismo', category: 'Ristorazione', logo: L('le-vigne.webp'), bg: '#000000', fit: 'cover' },
  { name: 'Masseria Le Cantine', sector: 'Agriturismo', category: 'Ristorazione', logo: L('masseria-le-cantine.webp'), bg: '#f5ede0', pad: 10 },
  { name: 'Tenuta Terra Tefra', sector: 'Tenuta', category: 'Ristorazione', logo: L('tenuta-terra-tefra.webp'), bg: '#000000', fit: 'cover' },
  { name: 'Mani in Pasta', sector: 'Pasticceria Caffetteria', category: 'Ristorazione', logo: L('mani-in-pasta.webp'), bg: '#111111', pad: 8 },
  { name: 'Mauro Diana', sector: 'Pasticceria', category: 'Ristorazione', logo: L('mauro-diana.webp'), bg: '#161616', pad: 16 },
  { name: 'La Bottega di Nonna Elena', sector: 'Bottega alimentare', category: 'Ristorazione', logo: L('bottega-nonna-elena.webp'), bg: '#fbf4ea', pad: 14 },
  { name: "L'Oro Verde di Patierno", sector: 'Olio extravergine', category: 'Ristorazione', logo: L('oro-verde-patierno.webp'), bg: '#f6f0e1', pad: 12 },
  { name: "Maccarone's", sector: 'Pasta fresca', category: 'Ristorazione', logo: L('maccarones.webp'), bg: '#1b1512', pad: 12 },
  { name: 'Fieramosca 35', sector: 'Pub · Art Cafè', category: 'Ristorazione', logo: L('fieramosca35.webp'), bg: '#ffffff', pad: 6 },
  { name: 'Beverhouse', sector: 'Distribuzione bevande', category: 'Attività & Servizi', logo: L('beverhouse.webp'), bg: '#ffffff', pad: 6 },

  { name: 'Mary Fashion', sector: 'Abbigliamento donna', category: 'Moda & Bellezza', logo: L('mary-fashion.webp'), bg: '#141414', pad: 16 },
  { name: 'Chéri Lingerie', sector: 'Intimo', category: 'Moda & Bellezza', logo: L('cheri-lingerie.webp'), bg: '#fbe9ea', pad: 16 },
  { name: 'Hey Dey', sector: 'Abbigliamento', category: 'Moda & Bellezza', logo: L('hey-dey.webp'), bg: '#000000', fit: 'cover' },
  { name: 'IVN Studio', sector: 'Archivio metropolitano', category: 'Moda & Bellezza', logo: L('ivn-studio.webp'), bg: '#1a1712', pad: 16 },
  { name: 'Barberino Hair Culture', sector: 'Barber shop', category: 'Moda & Bellezza', logo: L('barberino.webp'), bg: '#d40000', fit: 'cover' },
  { name: 'The Barber Class', sector: 'Accademia barber · Fasulo', category: 'Moda & Bellezza', logo: L('the-barber-class.webp'), bg: '#ecebe7', pad: 10 },
  { name: 'Alex Club', sector: 'Fitness & Spa', category: 'Moda & Bellezza', logo: L('alex-club.webp'), bg: '#141414', pad: 14 },

  { name: 'Wave Events', sector: 'Eventi', category: 'Eventi', logo: L('wave-events.webp'), bg: '#111111', pad: 16 },
  { name: 'Bona Events', sector: 'Eventi e viaggi', category: 'Eventi', logo: L('bona-events.webp'), bg: '#000000', pad: 4 },
  { name: 'Life Events', sector: 'Feste ed eventi', category: 'Eventi', logo: L('life-events.webp'), bg: '#ffd55a', fit: 'cover' },
  { name: 'Dance in Malta', sector: 'Eventi di danza', category: 'Eventi', logo: L('dance-in-malta.svg'), bg: '#ffffff', pad: 12 },

  { name: "L'Angolo del Verde", sector: 'Giardinaggio e ferramenta', category: 'Attività & Servizi', logo: L('angolo-del-verde.webp'), bg: '#ffffff', pad: 10 },
  { name: 'DebiCar', sector: 'Automotive', category: 'Attività & Servizi', logo: L('debicar.webp'), bg: '#ffffff', pad: 12 },
];

export const clientCategories: ('Tutti' | ClientCategory)[] = [
  'Tutti',
  'Ristorazione',
  'Moda & Bellezza',
  'Eventi',
  'Attività & Servizi',
];
