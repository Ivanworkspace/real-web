import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Lightbulb, MessageCircle, Phone, Puzzle } from 'lucide-react';
import { Aurora, Eyebrow, Glass, SectionHead } from '../glass/Glass';
import { ServiceButtons } from '../ServiceBlocks';
import { servicePath, services } from '../../data/services';

type Tipo = 'idea' | 'bisogno';

/** Quello che i clienti ci dicono, con le loro parole. "msg" completa il messaggio WhatsApp. */
const frasi: { tipo: Tipo; testo: string; msg: string; slug: string }[] = [
  { tipo: 'idea', testo: 'Voglio aprire un’attività', msg: 'aprire un’attività', slug: 'consulenza' },
  { tipo: 'idea', testo: 'Voglio un marchio tutto mio', msg: 'creare un marchio tutto mio', slug: 'brand-identity' },
  { tipo: 'idea', testo: 'Voglio un sito, un e-commerce o un’app', msg: 'fare un sito, un e-commerce o un’app', slug: 'sviluppo' },
  { tipo: 'idea', testo: 'Voglio raccontare chi siamo in un video', msg: 'raccontare chi siamo in un video', slug: 'shooting' },
  { tipo: 'idea', testo: 'Voglio far visitare il mio locale da casa', msg: 'far visitare il mio locale da casa', slug: 'tour-virtuali' },
  { tipo: 'idea', testo: 'Voglio usare l’intelligenza artificiale', msg: 'usare l’intelligenza artificiale', slug: 'contenuti-ai' },
  { tipo: 'bisogno', testo: 'Mi serve qualcuno che segua tutto', msg: 'qualcuno che segua tutto', slug: 'management' },
  { tipo: 'bisogno', testo: 'Perdo ore tra fogli e prenotazioni', msg: 'un gestionale, perché perdo ore tra fogli e prenotazioni', slug: 'sviluppo' },
  { tipo: 'bisogno', testo: 'Su Google non mi trovano', msg: 'farmi trovare su Google', slug: 'presenza-online' },
  { tipo: 'bisogno', testo: 'La mia immagine è rimasta indietro', msg: 'rinnovare la mia immagine', slug: 'brand-identity' },
  { tipo: 'bisogno', testo: 'Non ho tempo per i social', msg: 'qualcuno che segua i social', slug: 'social-media' },
  { tipo: 'bisogno', testo: 'Non voglio stare davanti alla telecamera', msg: 'qualcuno che stia davanti alla telecamera al posto mio', slug: 'comparse' },
];

const elenca = (v: string[]) => (v.length < 2 ? v.join('') : `${v.slice(0, -1).join(', ')} e ${v[v.length - 1]}`);

export function messaggio(nome: string, scelte: number[]) {
  const di = (t: Tipo, prima = '') => elenca(scelte.filter((i) => frasi[i].tipo === t).map((i) => prima + frasi[i].msg));
  const idee = di('idea');
  const bisogni = di('bisogno', 'di ');
  return [
    `Ciao FutureCraft${nome.trim() ? `, sono di ${nome.trim()}` : ''}!`,
    idee && `Ho un’idea: vorrei ${idee}.`,
    bisogni && `Ho bisogno ${bisogni}.`,
    'Ne parliamo?',
  ]
    .filter(Boolean)
    .join(' ');
}
export const linkWhatsApp = (nome: string, scelte: number[] = []) =>
  `https://wa.me/393791408773?text=${encodeURIComponent(messaggio(nome, scelte))}`;

/* ------------------------------------------------------------------ */
/* Idea o bisogno: chi visita sceglie le sue frasi, il messaggio si scrive */
/* ------------------------------------------------------------------ */
export function DaDovePartiamo({ nome }: { nome: string }) {
  const [tipo, setTipo] = useState<Tipo>('idea');
  const [scelte, setScelte] = useState<number[]>([]);
  const cambia = (i: number) => setScelte((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const coinvolti = services.filter((s) => scelte.some((i) => frasi[i].slug === s.slug));
  const conta = (t: Tipo) => scelte.filter((i) => frasi[i].tipo === t).length;

  return (
    <section id="servizi" className="relative py-24 md:py-36 px-5 scroll-mt-10">
      <Aurora />
      <div className="relative max-w-6xl mx-auto">
        <SectionHead
          eyebrow="Raccontaci la tua"
          title="Da dove"
          accent="partiamo?"
          subtitle="Scegli le frasi che ti somigliano, anche più di una. Il messaggio per noi si scrive da solo."
        />

        <div className="flex justify-center mb-8 md:mb-10">
          <div className="glass rounded-full p-1.5 flex w-full max-w-[460px]" role="group" aria-label="Da dove parti">
            {(['idea', 'bisogno'] as Tipo[]).map((t) => {
              const on = tipo === t;
              const Icona = t === 'idea' ? Lightbulb : Puzzle;
              return (
                <button key={t} type="button" aria-pressed={on} onClick={() => setTipo(t)} className="bz-tocco relative flex-1 rounded-full px-3 py-3.5 text-[15px] md:text-lg font-semibold">
                  {on && <motion.span layoutId="bz-pillola" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', duration: 0.45, bounce: 0.12 }} />}
                  <span className={`relative inline-flex items-center justify-center gap-2 whitespace-nowrap ${on ? 'text-[#06070a]' : 'text-white/75'}`}>
                    <Icona className="w-4 h-4 md:w-5 md:h-5" aria-hidden />
                    {t === 'idea' ? 'Ho un’idea' : 'Ho un bisogno'}
                    {conta(t) > 0 && (
                      <span className={`min-w-[1.35rem] rounded-full px-1.5 text-xs leading-[1.35rem] ${on ? 'bg-cyan-300' : 'bg-white/20'}`} aria-label={`${conta(t)} scelte`}>
                        {conta(t)}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4 items-stretch">
          <div className="grid sm:grid-cols-2 gap-3 md:gap-4" role="group" aria-label={tipo === 'idea' ? 'Le tue idee' : 'I tuoi bisogni'}>
            {frasi.map((f, i) => {
              if (f.tipo !== tipo) return null;
              const on = scelte.includes(i);
              const Icona = services.find((s) => s.slug === f.slug)!.icon;
              return (
                <Glass
                  key={f.testo}
                  as="button"
                  type="button"
                  aria-pressed={on}
                  onClick={() => cambia(i)}
                  className={`bz-tocco bz-carta rounded-[24px] p-4 md:p-6 text-left flex sm:flex-col gap-4 items-center sm:items-start sm:min-h-[158px] ${on ? 'bz-scelta-on' : ''}`}
                >
                  <span className="flex sm:w-full items-start justify-between shrink-0">
                    <span className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${on ? 'bg-cyan-300 border-cyan-200 text-[#06070a]' : 'bg-white/[0.06] border-white/15 text-cyan-200'}`}>
                      {on ? <Check className="w-5 h-5" strokeWidth={2.6} aria-hidden /> : <Icona className="w-5 h-5" aria-hidden />}
                    </span>
                  </span>
                  <span className="sm:mt-auto text-[17px] md:text-xl font-semibold text-white leading-snug">{f.testo}</span>
                </Glass>
              );
            })}
          </div>

          <Glass strong hover={false} className="rounded-[28px] p-6 md:p-8 flex flex-col overflow-hidden">
            <div aria-hidden className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-cyan-400/20 blur-3xl max-w-none" />
            <h3 className="relative !text-left font-serif italic font-normal text-3xl md:text-4xl text-cyan-100">Il tuo messaggio</h3>
            <p aria-live="polite" className="relative mt-5 text-lg md:text-xl text-white leading-relaxed min-h-[8.5rem] break-words">
              {messaggio(nome, scelte)}
            </p>
            <div className="relative mt-auto pt-6">
              <a href={linkWhatsApp(nome, scelte)} target="_blank" rel="noopener noreferrer" className="btn-light bz-tocco w-full justify-center">
                <MessageCircle className="w-5 h-5" aria-hidden /> Invia su WhatsApp
              </a>
              <p className="mt-5 text-[15px] text-white/70 leading-relaxed min-h-[3rem]">
                {coinvolti.length ? (
                  <>
                    Ci lavoriamo con{' '}
                    {coinvolti.map((s, k) => (
                      <React.Fragment key={s.slug}>
                        {k > 0 && ', '}
                        <Link to={servicePath(s.slug)} className="text-cyan-200 underline underline-offset-4 hover:text-white">
                          {s.name}
                        </Link>
                      </React.Fragment>
                    ))}
                    .
                  </>
                ) : (
                  'Primo incontro gratuito, senza impegno.'
                )}
              </p>
            </div>
          </Glass>
        </div>

        <h3 className="mt-24 md:mt-32 mb-8 md:mb-10 text-center text-3xl md:text-5xl font-semibold text-white text-balance">
          Tutto quello che serve, <span className="font-serif italic font-normal text-cyan-200">un solo team.</span>
        </h3>
        <ServiceButtons />
      </div>
    </section>
  );
}

export function Chiusura({ nome }: { nome: string }) {
  return (
    <section className="relative py-24 md:py-36 px-5 overflow-hidden">
      <Aurora />
      <div className="relative max-w-6xl mx-auto">
        <Glass strong hover={false} className="rounded-[36px] md:rounded-[44px] px-6 py-16 md:px-16 md:py-24 text-center">
          <Eyebrow>Primo incontro gratuito</Eyebrow>
          <h2 className="mt-7 !text-[2.6rem] md:!text-7xl lg:!text-8xl font-semibold text-white !leading-[1] text-balance">
            Tu metti l’idea.
            <span className="block font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-teal-200 pb-3">
              Al resto pensiamo insieme.
            </span>
          </h2>
          <p className="mt-5 text-white/70 max-w-xl mx-auto text-lg">
            Veniamo da te, ascoltiamo e ti diciamo con chiarezza cosa faremmo e quanto costa.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={linkWhatsApp(nome)} target="_blank" rel="noopener noreferrer" className="btn-light bz-tocco justify-center">
              <MessageCircle className="w-5 h-5" aria-hidden /> Scrivici su WhatsApp
            </a>
            <a href="tel:+393791408773" className="bz-tocco inline-flex items-center justify-center gap-2 rounded-full px-7 py-[.9rem] font-semibold text-white border border-white/25 hover:bg-white/10 transition-colors">
              <Phone className="w-4 h-4" aria-hidden /> 379 140 8773
            </a>
          </div>
        </Glass>
      </div>
    </section>
  );
}
