/** Servizio comparse e frontman: un video per ogni cliente.
 *  Il messaggio vende il servizio, mai la persona: il nome compare solo come credito. */
const V = '/video/comparse/';

export interface ComparsaVideo {
  id: string;
  client: string;
  sector: string;
  text: string;
  src: string;
  poster: string;
}

const video = (id: string, client: string, sector: string, text: string): ComparsaVideo => ({
  id, client, sector, text, src: `${V}${id}.mp4`, poster: `${V}${id}.jpg`,
});

export const comparseVideos: ComparsaVideo[] = [
  video('la-rambla', 'La Rambla', 'Ristorante pizzeria', 'Invita a pranzo e presenta i piatti della domenica.'),
  video('mary-fashion', 'Mary Fashion', 'Abbigliamento donna', 'Lancia la collezione e mostra i capi indossati.'),
  video('permaflex', 'Permaflex', 'Materassi', 'Spiega il prodotto con parole semplici.'),
  video('fieramosca35', 'Fieramosca 35 Art Cafè', 'Pub', 'Accompagna il cliente dentro il locale.'),
  video('mauro-diana', 'Mauro Diana', 'Pasticceria', 'Lancia un’iniziativa ed entra in laboratorio con il pasticcere.'),
];

export const comparseShowreel = { src: `${V}showreel.mp4`, poster: `${V}showreel.jpg` };
export const comparsaPhoto = '/images/comparse/melanie.jpg';
