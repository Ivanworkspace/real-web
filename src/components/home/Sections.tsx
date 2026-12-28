import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { Aurora, Eyebrow, Glass, SectionHead } from '../glass/Glass';
import { ServiceButtons } from '../ServiceBlocks';
import { results, resultsNote } from '../../data/results';

const WHATSAPP = 'https://wa.me/393791408773';
const ease = [0.2, 0.8, 0.2, 1] as const;

/* ------------------------------------------------------------------ */
/* Manifesto: le frasi si accendono mentre scorri                      */
/* ------------------------------------------------------------------ */
function ScrollLine({ text, i, total, progress }: { text: string; i: number; total: number; progress: any }) {
  const start = i / (total + 1);
  const opacity = useTransform(progress, [start, start + 0.18], [0.15, 1]);
  return (
    <motion.p style={{ opacity }} className="text-3xl md:text-6xl font-semibold text-white leading-[1.08] tracking-tight">
      {text}
    </motion.p>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
  const lines = ['Un’azienda non cresce con un post.', 'Né con un sito, da solo.', 'Cresce quando ogni parte lavora insieme.'];
  return (
    <section ref={ref} className="relative py-28 md:py-44 px-5">
      <div className="max-w-5xl mx-auto">
        <Eyebrow>Facciamo chiarezza</Eyebrow>
        <div className="mt-10 space-y-3 md:space-y-4">
          {lines.map((l, i) => (
            <ScrollLine key={l} text={l} i={i} total={lines.length} progress={scrollYProgress} />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-12 max-w-2xl text-lg md:text-xl text-white/60 leading-relaxed"
        >
          FutureCraft progetta il futuro della tua azienda e lo realizza: strategia, immagine, tecnologia,
          presenza online e comunicazione, curate da un solo team che conosce la tua attività. Un referente,
          un piano chiaro, nessun pezzo lasciato al caso.
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Servizi: solo pulsanti, i dettagli stanno nella pagina di ognuno    */
/* ------------------------------------------------------------------ */
export function ServicesGrid() {
  return (
    <section id="servizi" className="relative py-24 md:py-32 px-5 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Cosa facciamo" title="Di cosa" accent="hai bisogno?" subtitle="Scegli il servizio e scopri come lavoriamo." />
        <ServiceButtons />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Il metodo: sei fasi su un anello, che girano da sole                */
/* ------------------------------------------------------------------ */
const steps = [
  { t: 'Ascoltiamo', d: 'Veniamo nella tua azienda: chi siete, dove volete arrivare, cosa vi frena.' },
  { t: 'Analizziamo', d: 'Immagine, presenza online, strumenti e concorrenza: una fotografia chiara di oggi.' },
  { t: 'Progettiamo', d: 'Il piano per il futuro dell’azienda, ambito per ambito, con priorità e tempi.' },
  { t: 'Realizziamo', d: 'Brand, siti, app, contenuti, shooting: lo stesso team mette in pratica il piano.' },
  { t: 'Lanciamo', d: 'Online, sui social e sul territorio, con un messaggio coerente ovunque.' },
  { t: 'Miglioriamo', d: 'Misuriamo i risultati, teniamo ciò che funziona e alziamo l’asticella.' },
];

export function Method() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2800);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="relative py-24 md:py-32 px-5">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHead
            align="left"
            eyebrow="Il metodo"
            title="Un percorso che"
            accent="non si ferma."
            subtitle="Sei fasi per accompagnare la tua azienda dal presente al futuro. Poi si riparte, ogni volta da un gradino più in alto."
          />
          <div className="space-y-2" onMouseLeave={() => setPaused(false)}>
            {steps.map((s, i) => (
              <button
                key={s.t}
                onMouseEnter={() => {
                  setPaused(true);
                  setActive(i);
                }}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl px-5 py-4 transition-all duration-500 ${
                  active === i ? 'glass' : 'border border-transparent hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className={`font-mono text-xs ${active === i ? 'text-cyan-300' : 'text-white/30'}`}>0{i + 1}</span>
                  <span className={`text-lg font-semibold ${active === i ? 'text-white' : 'text-white/45'}`}>{s.t}</span>
                </div>
                <AnimatePresence initial={false}>
                  {active === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="pl-9 text-white/60 text-[15px] leading-relaxed overflow-hidden"
                    >
                      <span className="block pt-2">{s.d}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>
        </div>

        {/* anello */}
        <div className="relative mx-auto w-full max-w-[460px] aspect-square">
          <div className="absolute inset-[8%] rounded-full border border-white/10" />
          <div className="absolute inset-[8%] rounded-full border border-dashed border-cyan-300/20 animate-spin-slow" />
          {steps.map((s, i) => {
            const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(a) * 42;
            const y = 50 + Math.sin(a) * 42;
            const on = active === i;
            return (
              <button
                key={s.t}
                onClick={() => {
                  setPaused(true);
                  setActive(i);
                }}
                aria-label={s.t}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className={`glass flex items-center justify-center rounded-full transition-all duration-500 ${
                    on ? 'w-16 h-16 md:w-20 md:h-20 text-white shadow-[0_0_40px_-4px_rgba(103,232,249,0.6)]' : 'w-11 h-11 md:w-14 md:h-14 text-white/50'
                  }`}
                >
                  <span className="font-mono text-xs md:text-sm">0{i + 1}</span>
                </span>
              </button>
            );
          })}
          <Glass strong hover={false} className="absolute inset-[30%] rounded-full flex flex-col items-center justify-center text-center p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.35 }}
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/45">Fase 0{active + 1}</div>
                <div className="mt-1 font-serif italic text-2xl md:text-3xl text-white">{steps[active].t}</div>
              </motion.div>
            </AnimatePresence>
          </Glass>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Risultati veri: schede in vetro con link al video                   */
/* ------------------------------------------------------------------ */
export function Results() {
  const [top, ...rest] = results;
  return (
    <section id="risultati" className="relative py-24 md:py-32 px-5 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHead
          eyebrow="Alcuni risultati"
          title="Oltre 28 milioni"
          accent="di visualizzazioni."
          subtitle="È il totale di alcuni nostri clienti, su Instagram e TikTok. Sono numeri veri, e i social sono solo uno degli ambiti in cui lavoriamo."
        />

        <div className="grid lg:grid-cols-3 gap-4">
          {/* scheda grande */}
          <motion.a
            href={top.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="lg:row-span-2 group"
          >
            <Glass strong className="h-full rounded-[32px] p-8 md:p-10 flex flex-col overflow-hidden">
              <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl max-w-none" />
              <div className="flex items-center justify-between text-xs text-white/55">
                <span className="uppercase tracking-[0.18em]">Il più visto</span>
                <span className="inline-flex items-center gap-1">
                  {top.platform} <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="mt-auto pt-16">
                <div className="font-display text-6xl md:text-7xl lg:!text-5xl xl:!text-7xl font-semibold text-white tracking-tight whitespace-nowrap">{top.value}</div>
                <div className="mt-2 text-white/70 text-lg">{top.label}</div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="text-white font-semibold text-xl">{top.client}</div>
                  <div className="text-white/50 text-sm">{top.sector}</div>
                  {top.note && <div className="mt-3 text-cyan-200/80 text-sm">{top.note}</div>}
                </div>
              </div>
            </Glass>
          </motion.a>

          {rest.map((r, i) => (
            <motion.a
              key={r.client}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease }}
              className={`group ${i >= 4 ? 'lg:col-span-1' : ''}`}
            >
              <Glass className="h-full rounded-[26px] p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-white font-semibold">{r.client}</div>
                    <div className="text-white/45 text-xs">{r.sector}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/50 shrink-0">
                    {r.platform}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="mt-6 font-display text-4xl md:text-5xl font-semibold text-white">{r.value}</div>
                <div className="text-white/60 text-sm">{r.label}</div>
                {r.note && <div className="mt-3 text-cyan-200/75 text-[13px] leading-snug">{r.note}</div>}
              </Glass>
            </motion.a>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-white/35">{resultsNote}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Chiusura                                                            */
/* ------------------------------------------------------------------ */
export function FinalCta() {
  return (
    <section className="relative py-24 md:py-36 px-5 overflow-hidden">
      <Aurora />
      <div className="relative max-w-5xl mx-auto">
        <Glass strong hover={false} className="rounded-[40px] px-6 py-14 md:px-16 md:py-20 text-center">
          <Eyebrow>Primo incontro gratuito</Eyebrow>
          <h2 className="mt-6 text-4xl md:text-7xl font-semibold text-white leading-[1.02] text-balance">
            Parliamo della <span className="font-serif italic font-normal text-cyan-200">tua azienda.</span>
          </h2>
          <p className="mt-5 text-white/60 max-w-xl mx-auto text-lg">
            Veniamo da te, guardiamo insieme dove può arrivare la tua azienda e ti diciamo con chiarezza cosa faremmo e quanto costa.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-light group">
              <MessageCircle className="w-4 h-4" /> Scrivici su WhatsApp
            </a>
            <Glass as={Link} to="/contact" className="btn-glass">
              <MapPin className="w-4 h-4" /> Tutti i contatti
            </Glass>
          </div>
        </Glass>
      </div>
    </section>
  );
}
