import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, LayoutDashboard, MonitorSmartphone, ShoppingCart, Smartphone, Workflow } from 'lucide-react';
import { Aurora, Glass, SectionHead } from '../components/glass/Glass';
import { Offer } from '../components/home/Offer';
import { FaceSection, FinalCta, Method } from '../components/home/Sections';
import { getLenis } from '../components/fx/SmoothScroll';
import { Seo } from '../components/Seo';

const ease = [0.2, 0.8, 0.2, 1] as const;

const webSolutions = [
  { icon: Globe, title: 'Siti web', description: 'Siti vetrina e landing page veloci, curati nel design e ottimizzati per Google.' },
  { icon: ShoppingCart, title: 'E-commerce', description: 'Catalogo, pagamenti, spedizioni e pannello per gestire gli ordini.' },
  { icon: Smartphone, title: 'App web e mobile', description: 'Applicazioni su misura per i tuoi clienti o per il tuo team.' },
  { icon: MonitorSmartphone, title: 'App per totem', description: 'Ordini al tavolo, menù digitali, check-in e informazioni.' },
  { icon: LayoutDashboard, title: 'Gestionali', description: 'Magazzino, prenotazioni, clienti, fatture e personale.' },
  { icon: Workflow, title: 'Automazioni', description: 'Colleghiamo i tuoi strumenti ed eliminiamo il lavoro ripetitivo.' },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: -90 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export function ServicesPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Link diretti tipo /servizi#management, #consulenza, #singoli, #comparse
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const t = window.setTimeout(() => scrollToId(id), 450);
    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <div className="relative">
      <Seo
        title="Servizi e prezzi · Management, consulenza, comparse, siti e tour virtuali | FutureCraft"
        description="Management dei social, consulenza marketing, shooting, comparse e frontman per video, gestione presenza online, sviluppo siti e app, tour virtuali 360°."
        path="/servizi"
      />

      {/* HERO */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 px-5 overflow-hidden text-center">
        <Aurora />
        <div className="relative max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease }}
            className="text-5xl md:text-8xl font-semibold text-white leading-[0.95] tracking-tight"
          >
            Servizi e <span className="font-serif italic font-normal text-cyan-200">prezzi.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-6 text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
          >
            Scegli se affidarci tutta la comunicazione, farti guidare con una consulenza o prendere un solo servizio.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {[
              ['management', 'Management'],
              ['consulenza', 'Consulenza'],
              ['singoli', 'Servizi singoli'],
              ['comparse', 'Comparse e frontman'],
              ['sviluppo', 'Sviluppo e programmazione'],
            ].map(([id, label]) => (
              <Glass as="button" key={id} onClick={() => (location.hash === `#${id}` ? scrollToId(id) : navigate({ hash: id }))} className="rounded-full px-5 py-2.5 text-sm text-white/80 hover:text-white">
                {label}
              </Glass>
            ))}
          </motion.div>
        </div>
      </section>

      <Offer id="listino" />
      <FaceSection />

      {/* SVILUPPO E PROGRAMMAZIONE */}
      <section id="sviluppo" className="relative py-24 md:py-32 px-5 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <SectionHead
            eyebrow="Sviluppo e programmazione"
            title="Software su misura,"
            accent="fatto in casa."
            subtitle="Siti, e-commerce, app e gestionali progettati e programmati da noi. Veloci, facili da usare e trovabili su Google."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {webSolutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.06, ease }}
              >
                <Glass className="h-full rounded-[24px] p-6">
                  <div className="glass w-12 h-12 rounded-2xl flex items-center justify-center text-cyan-200">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white !text-left">{s.title}</h3>
                  <p className="mt-2 text-white/55 text-[15px] leading-relaxed">{s.description}</p>
                </Glass>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a
              href={`https://wa.me/393791408773?text=${encodeURIComponent('Ciao FutureCraft, ho un progetto software da realizzare')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light group"
            >
              Raccontaci la tua idea <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <Method />
      <FinalCta />
    </div>
  );
}
