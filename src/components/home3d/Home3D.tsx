import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Glass } from '../glass/Glass';
import { Manifesto, Method, Results } from '../home/Sections';
import { ClientsShowcase } from '../ClientsShowcase';
import { CLIENTI_TOTALI } from '../../data/clients';
import { services } from '../../data/services';
import { Chiusura, DaDovePartiamo, linkWhatsApp } from './Sezioni';
import { getLenis } from '../fx/SmoothScroll';
import type { Scena } from './scena';
import './home3d.css';

const TAPPE = ['Tu', 'L’idea', 'Il progetto', 'Prende vita', 'Insieme'];
const CAPITOLI = TAPPE.length;

/** Home: un'idea o un bisogno diventano, insieme, il futuro di chi visita */
export function Home3D() {
  const corsa = useRef<HTMLDivElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const testi = useRef<(HTMLDivElement | null)[]>([]);
  const scena = useRef<Scena | null>(null);
  const tRef = useRef(0);
  const tappe = useRef<(HTMLButtonElement | null)[]>([]);
  const nomeRef = useRef('');
  const [nome, setNome] = useState('');
  const [stato, setStato] = useState<'carico' | 'pronta' | 'senza3d'>('carico');

  useEffect(() => {
    let via = false;
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('./scena')
      .then((m) => (via || !canvas.current ? null : m.creaScena(canvas.current, { calmo })))
      .then((s) => {
        if (!s) return;
        if (via) return s.dispose();
        scena.current = s;
        s.setT(tRef.current);
        if (nomeRef.current) s.setNome(nomeRef.current);
        setStato('pronta');
      })
      .catch((e) => {
        console.error('Scena 3D non disponibile', e);
        if (!via) setStato('senza3d');
      });
    return () => {
      via = true;
      scena.current?.dispose();
      scena.current = null;
    };
  }, []);

  // un solo ascolto dello scorrimento: muove la scena e accende il testo del capitolo
  useEffect(() => {
    const aggiorna = () => {
      const c = corsa.current;
      const p = palco.current;
      if (!c || !p) return;
      const r = c.getBoundingClientRect();
      const tot = Math.max(1, r.height - window.innerHeight);
      const t = Math.min(1, Math.max(0, -r.top / tot)) * (CAPITOLI - 1);
      p.dataset.fine = String(-r.top >= tot);
      tRef.current = t;
      scena.current?.setT(t);
      testi.current.forEach((el, i) => {
        if (!el) return;
        const d = Math.abs(t - i);
        const o = Math.min(1, Math.max(0, (0.42 - d) / 0.16));
        el.style.opacity = String(o);
        el.style.visibility = o > 0 ? 'visible' : 'hidden';
        el.style.transform = `translateY(${(i - t) * 60}px)`;
        const b = tappe.current[i];
        if (b) {
          b.style.setProperty('--pieno', String(Math.min(1, Math.max(0, t - i + 1))));
          if (Math.round(t) === i) b.setAttribute('aria-current', 'step');
          else b.removeAttribute('aria-current');
        }
      });
    };
    aggiorna();
    window.addEventListener('scroll', aggiorna, { passive: true });
    window.addEventListener('resize', aggiorna);
    return () => {
      window.removeEventListener('scroll', aggiorna);
      window.removeEventListener('resize', aggiorna);
    };
  }, []);

  const cambiaNome = (v: string) => {
    setNome(v);
    nomeRef.current = v;
    scena.current?.setNome(v);
  };
  const vai = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const l = getLenis();
    if (l) l.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView();
  };
  const vaiATappa = (i: number) => {
    const c = corsa.current;
    if (!c) return;
    const y = c.getBoundingClientRect().top + window.scrollY + ((c.offsetHeight - window.innerHeight) * i) / (CAPITOLI - 1);
    const l = getLenis();
    if (l) l.scrollTo(y, { duration: 1.8 });
    else window.scrollTo(0, y);
  };
  const cap = (i: number) => ({ className: 'bz-testo', ref: (el: HTMLDivElement | null) => void (testi.current[i] = el) });

  return (
    <main className="bz">
      <div ref={corsa} className="bz-corsa" style={{ height: `${CAPITOLI * 125}vh` }}>
        <div ref={palco} className="bz-palco" data-stato={stato}>
          <canvas ref={canvas} aria-hidden />
          <div className="bz-velo" aria-hidden />

          <div {...cap(0)}>
            <Glass hover={false} className="eyebrow !normal-case !tracking-normal !text-[13px] !font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Strategia · Immagine · Tecnologia · Comunicazione
            </Glass>
            <h1>
              Hai un’idea.
              <br />
              Hai un bisogno.
              <span className="bz-corsivo">Il tuo futuro lo creiamo insieme.</span>
            </h1>
            <div className="bz-azioni">
              <a className="btn-light bz-tocco group" href="#servizi" onClick={(e) => vai(e, 'servizi')}>
                Raccontaci la tua
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <Glass as="a" className="btn-glass bz-tocco" href={linkWhatsApp(nome)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
              </Glass>
            </div>
            <Glass strong hover={false} className="bz-numeri rounded-[26px] grid grid-cols-3 divide-x divide-white/10">
              {[
                [`${CLIENTI_TOTALI}+`, 'clienti, anche all’estero'],
                [`${services.length}`, 'servizi, un solo team'],
                ['1', 'referente per tutto'],
              ].map(([n, d]) => (
                <div key={d}>
                  <strong>{n}</strong>
                  <span>{d}</span>
                </div>
              ))}
            </Glass>
          </div>

          <div {...cap(1)}>
            <h2>
              All’inizio è <span className="bz-corsivo">un groviglio.</span>
            </h2>
            <p>Un’idea in testa, un problema da risolvere, mille cose da fare. Va bene così: si parte da lì.</p>
          </div>

          <div {...cap(2)}>
            <h2>
              Insieme diventa <span className="bz-corsivo">un progetto.</span>
            </h2>
            <p>Mettiamo in ordine i pezzi: strategia, immagine, tecnologia e comunicazione. Un piano solo, con un solo team.</p>
          </div>

          <div {...cap(3)}>
            <h2>
              Poi prende vita, <span className="bz-corsivo">con il tuo nome.</span>
            </h2>
            <label className="bz-campo glass glass-strong">
              <span>Come si chiama, o come si chiamerà?</span>
              <input
                name="attivita"
                value={nome}
                maxLength={26}
                onChange={(e) => cambiaNome(e.target.value)}
                placeholder="Scrivi qui il nome…"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
          </div>

          <div {...cap(4)}>
            <h2>
              Il {nome.trim() ? `futuro di ${nome.trim()}` : 'tuo futuro'} <span className="bz-corsivo">lo creiamo insieme.</span>
            </h2>
            <p>Negozio, studio, fabbrica, albergo o agriturismo: cambia l’attività, noi restiamo al tuo fianco.</p>
            <div className="bz-azioni">
              <a className="btn-light bz-tocco group" href="#servizi" onClick={(e) => vai(e, 'servizi')}>
                Da dove partiamo?
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
            </div>
          </div>

          <nav className="bz-tappe glass" aria-label="Tappe del racconto">
            {TAPPE.map((n, i) => (
              <button key={n} type="button" ref={(el) => void (tappe.current[i] = el)} onClick={() => vaiATappa(i)}>
                {n}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <Manifesto />
      <DaDovePartiamo nome={nome} />
      <Method />
      <section id="clienti" className="relative py-24 md:py-32 px-5">
        <div className="max-w-6xl mx-auto">
          <ClientsShowcase title="Il loro futuro è già cominciato" subtitle="Alcuni dei nostri clienti. Lavoriamo in tutta Italia e anche all’estero." />
        </div>
      </section>
      <Results />
      <Chiusura nome={nome} />
    </main>
  );
}
