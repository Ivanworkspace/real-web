import { Bot, Briefcase, Camera, Code2, Compass, Globe2, Instagram, LucideIcon, Palette, Rotate3d, Users } from 'lucide-react';
import { consultingPlans, managementPlans, Plan, singleServices } from './offer';

/** Tutti i servizi: in home e in /servizi compare solo il pulsante, il resto sta nella pagina /servizi/<slug>. */
export interface Service {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** pulsante largo nella griglia */
  wide?: boolean;
  title: string;
  accent: string;
  intro: string;
  includes: string[];
  details: { title: string; text: string }[];
  plans?: Plan[];
  video?: { src: string; poster: string; label: string };
  cta: string;
}

/** L'elenco "cosa comprende" resta scritto una volta sola, nel listino (offer.ts) */
const includesOf = (id: string) => singleServices.find((s) => s.id === id)?.includes ?? [];

export const services: Service[] = [
  {
    slug: 'management',
    name: 'Management',
    icon: Briefcase,
    wide: true,
    title: 'Pensiamo a tutto noi,',
    accent: 'ogni mese.',
    intro: 'Un solo team segue immagine, social, contenuti e presenza online della tua azienda. Tu hai un referente e continui a fare il tuo lavoro.',
    includes: ['Un referente dedicato', 'Strategia personalizzata', 'Riprese in sede e montaggio', 'Report dei risultati'],
    details: [],
    plans: managementPlans,
    cta: 'Affidaci la tua comunicazione',
  },
  {
    slug: 'consulenza',
    name: 'Strategia e consulenza',
    icon: Compass,
    wide: true,
    title: 'Ti diamo la direzione,',
    accent: 'il tuo team la segue.',
    intro: 'Analizziamo l’azienda e tracciamo la strada: dove sei oggi, dove vuoi arrivare e quali passi fare, in ordine di priorità.',
    includes: ['Analisi di immagine, social e strumenti', 'Confronto con la concorrenza', 'Piano d’azione con tempi e budget', 'Incontro di presentazione in sede'],
    details: [],
    plans: consultingPlans,
    cta: 'Scopriamo da dove partire',
  },
  {
    slug: 'shooting',
    name: 'Shooting foto e video',
    icon: Camera,
    title: 'Una giornata di riprese,',
    accent: 'contenuti per mesi.',
    intro: 'Veniamo nella tua attività con l’attrezzatura professionale e riprendiamo prodotti, piatti, capi, ambienti e persone.',
    includes: includesOf('shooting'),
    details: [
      { title: 'Prima', text: 'Decidiamo insieme cosa riprendere e prepariamo la scaletta della giornata.' },
      { title: 'Durante', text: 'Giriamo foto e video in sede, seguendo noi luci, inquadrature e persone.' },
      { title: 'Dopo', text: 'Montiamo, sistemiamo i colori e ti consegniamo i file pronti da usare.' },
    ],
    video: { src: '/video/shooting.mp4', poster: '/video/shooting.jpg', label: 'Shooting per Mary Fashion' },
    cta: 'Organizziamo il tuo shooting',
  },
  {
    slug: 'comparse',
    name: 'Comparse e frontman',
    icon: Users,
    title: 'Il video lo fai.',
    accent: 'Senza metterci la faccia.',
    intro: 'Se non ti piace stare davanti alla telecamera, ci pensiamo noi: portiamo nella tua attività una persona abituata a farlo, che racconta il tuo lavoro ai tuoi clienti.',
    includes: includesOf('comparse'),
    details: [
      { title: 'Comparsa', text: 'Una presenza nelle scene: il cliente al tavolo, chi prova il prodotto, chi entra in negozio.' },
      { title: 'Frontman', text: 'Una persona che parla in camera al posto tuo e presenta locale, prodotti e offerte.' },
      { title: 'Casting', text: 'Scegliamo la persona adatta al tuo pubblico e al tono della tua attività.' },
    ],
    cta: 'Raccontaci cosa vuoi far vedere',
  },
  {
    slug: 'social-media',
    name: 'Social media',
    icon: Instagram,
    title: 'I tuoi social,',
    accent: 'seguiti con un piano.',
    intro: 'Gestiamo Instagram, TikTok e Facebook della tua attività: idee, riprese, grafiche, testi e pubblicazione.',
    includes: ['Piano dei contenuti', 'Reel, foto e grafiche', 'Testi e pubblicazione', 'Report dei risultati'],
    details: [
      { title: 'Idee', text: 'Partiamo da quello che vendi e da chi vuoi raggiungere, poi scegliamo cosa raccontare.' },
      { title: 'Contenuti', text: 'Veniamo a girare da te e montiamo tutto noi, con uno stile riconoscibile.' },
      { title: 'Continuità', text: 'Pubblichiamo con regolarità e guardiamo i dati per capire cosa ripetere.' },
    ],
    cta: 'Mettiamo in moto i tuoi social',
  },
  {
    slug: 'brand-identity',
    name: 'Brand identity e grafica',
    icon: Palette,
    title: 'Un’immagine',
    accent: 'che si riconosce.',
    intro: 'Logo, menù, locandine, biglietti e video per gli schermi del locale: tutto con lo stesso stile, ovunque ti vedano.',
    includes: includesOf('brand'),
    details: [
      { title: 'Logo', text: 'Lo creiamo da zero o rimettiamo in ordine quello che hai già.' },
      { title: 'Materiali', text: 'Menù, biglietti da visita, locandine e grafiche pronte per la stampa.' },
      { title: 'Schermi', text: 'Menù e video per le TV del locale, facili da leggere anche da lontano.' },
    ],
    cta: 'Diamo un volto alla tua attività',
  },
  {
    slug: 'sviluppo',
    name: 'Siti, app e gestionali',
    icon: Code2,
    title: 'Software su misura,',
    accent: 'fatto in casa.',
    intro: 'Siti, e-commerce, app e gestionali progettati e programmati da noi. Veloci, facili da usare e trovabili su Google.',
    includes: includesOf('sviluppo'),
    details: [
      { title: 'Siti web', text: 'Siti vetrina e landing page veloci, curati nel design e ottimizzati per Google.' },
      { title: 'E-commerce', text: 'Catalogo, pagamenti, spedizioni e pannello per gestire gli ordini.' },
      { title: 'App web e mobile', text: 'Applicazioni su misura per i tuoi clienti o per il tuo team.' },
      { title: 'App per totem', text: 'Ordini al tavolo, menù digitali, check-in e informazioni.' },
      { title: 'Gestionali', text: 'Magazzino, prenotazioni, clienti, fatture e personale.' },
      { title: 'Automazioni', text: 'Colleghiamo i tuoi strumenti ed eliminiamo il lavoro ripetitivo.' },
    ],
    cta: 'Raccontaci la tua idea',
  },
  {
    slug: 'presenza-online',
    name: 'Presenza su Google',
    icon: Globe2,
    title: 'Quando ti cercano,',
    accent: 'ti trovano.',
    intro: 'Curiamo tutto quello che compare quando qualcuno cerca la tua azienda su Google e sulle mappe.',
    includes: includesOf('presenza-online'),
    details: [
      { title: 'Scheda Google', text: 'Foto, orari, telefono e indirizzo giusti, sempre aggiornati.' },
      { title: 'Recensioni', text: 'Rispondiamo con cura, anche a quelle negative.' },
      { title: 'Profili', text: 'Le stesse informazioni ovunque, così il cliente non si confonde.' },
    ],
    cta: 'Sistemiamo la tua presenza online',
  },
  {
    slug: 'tour-virtuali',
    name: 'Tour virtuali',
    icon: Rotate3d,
    title: 'Entrano dal telefono,',
    accent: 'prima di venirci.',
    intro: 'Il cliente visita la tua attività a 360° ovunque si trovi e sa già cosa lo aspetta.',
    includes: includesOf('tour-virtuali'),
    details: [
      { title: 'Riprese', text: 'Veniamo da te e riprendiamo gli ambienti a 360°.' },
      { title: 'Tour', text: 'Uniamo le stanze in un percorso e aggiungiamo i punti informativi.' },
      { title: 'Online', text: 'Lo mettiamo sul tuo sito e su Google, pronto da condividere.' },
    ],
    cta: 'Apri le porte della tua attività',
  },
  {
    slug: 'contenuti-ai',
    name: 'Contenuti con AI',
    icon: Bot,
    title: 'Più contenuti,',
    accent: 'senza un nuovo set.',
    intro: 'Usiamo l’intelligenza artificiale per creare immagini, voci e video che completano le riprese vere. Ogni contenuto passa da una persona prima di uscire.',
    includes: ['Capi mostrati su modella', 'Voci fuori campo', 'Immagini e video per i social', 'Controllo umano su ogni contenuto'],
    details: [
      { title: 'Moda', text: 'Parti dalla foto del capo e lo vedi indossato, senza organizzare uno shooting.' },
      { title: 'Voce', text: 'Voci naturali per raccontare i tuoi video quando nessuno vuole parlare.' },
      { title: 'Idee', text: 'Scene e ambientazioni difficili da girare dal vivo.' },
    ],
    cta: 'Vediamo cosa possiamo creare',
  },
];

export const servicePath = (slug: string) => `/servizi/${slug}`;
export const serviceWhatsApp = (name: string) =>
  `https://wa.me/393791408773?text=${encodeURIComponent(`Ciao FutureCraft, vorrei informazioni sul servizio: ${name}`)}`;
