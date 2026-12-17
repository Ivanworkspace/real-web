import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, Check, Compass } from 'lucide-react';
import { Glass, SectionHead } from '../glass/Glass';
import { consultingPlans, managementPlans, Plan, priceLabel, singleServices } from '../../data/offer';

const WHATSAPP = '393791408773';
const ease = [0.2, 0.8, 0.2, 1] as const;
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

function PlanCard({ p, kind, i }: { p: Plan; kind: string; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, delay: i * 0.07, ease }}
      className="relative"
    >
      {p.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-900">
          Il più scelto
        </span>
      )}
      <Glass
        strong={p.highlight}
        className={`h-full rounded-[28px] p-7 flex flex-col ${p.highlight ? 'ring-1 ring-cyan-300/40 shadow-[0_0_80px_-20px_rgba(103,232,249,0.45)]' : ''}`}
      >
        <div className="text-white/50 text-xs uppercase tracking-[0.18em]">{kind}</div>
        <h3 className="mt-2 text-3xl font-semibold text-white !text-left">{p.name}</h3>
        <p className="text-white/55 text-sm mt-1">{p.tagline}</p>
        <div className="mt-6 flex items-baseline gap-1">
          <span className="font-display text-3xl md:text-4xl font-semibold text-white">{priceLabel(p.price)}</span>
          {p.price && p.period && <span className="text-white/50 text-sm">{p.period} + IVA</span>}
        </div>
        <ul className="mt-6 space-y-3 text-[15px]">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 text-white/75">
              <Check className="w-4 h-4 mt-1 shrink-0 text-cyan-300" />
              {f}
            </li>
          ))}
        </ul>
        <a
          href={wa(`Ciao FutureCraft, vorrei informazioni su ${kind} – ${p.name}`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-auto pt-8 ${p.highlight ? '' : ''}`}
        >
          <span className={`${p.highlight ? 'btn-light' : 'glass btn-glass'} w-full justify-center group`}>
            Parliamone <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </Glass>
    </motion.div>
  );
}

export function Offer({ id = 'offerta' }: { id?: string }) {
  const location = useLocation();
  const [tab, setTab] = useState<'management' | 'consulenza'>(location.hash === '#consulenza' ? 'consulenza' : 'management');
  // i link /servizi#consulenza e #management aprono la scheda giusta
  useEffect(() => {
    if (location.hash === '#consulenza') setTab('consulenza');
    if (location.hash === '#management') setTab('management');
  }, [location.hash]);
  const tabs = [
    { id: 'management' as const, label: 'Management', icon: Briefcase, desc: 'Ci occupiamo noi di tutto, ogni mese.' },
    { id: 'consulenza' as const, label: 'Consulenza', icon: Compass, desc: 'Ti diamo la direzione, il tuo team la segue.' },
  ];
  const plans = tab === 'management' ? managementPlans : consultingPlans;

  return (
    <section id={id} className="relative py-24 md:py-32 px-5 scroll-mt-24">
      {/* ancore per i link dalla home */}
      <div className="max-w-6xl mx-auto">
        <SectionHead
          eyebrow="Come lavoriamo con te"
          title="Management o consulenza:"
          accent="scegli tu."
          subtitle="Prezzi chiari, senza costi nascosti. Con il management facciamo tutto noi; con la consulenza ti diamo il piano e formiamo chi lo segue."
        />

        {/* interruttore in vetro */}
        <div className="relative flex justify-center mb-12">
          <span id="management" className="absolute -top-10" />
          <span id="consulenza" className="absolute -top-10" />
          <Glass hover={false} className="relative inline-flex rounded-full p-1.5">
            {tabs.map((t) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative z-10 flex items-center gap-2 rounded-full px-5 md:px-7 py-3 text-sm font-semibold transition-colors ${
                    on ? 'text-gray-900' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="offer-tab"
                      className="absolute inset-0 -z-10 rounded-full bg-white"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <t.icon className="w-4 h-4" /> {t.label}
                </button>
              );
            })}
          </Glass>
        </div>
        <p className="text-center text-white/55 -mt-6 mb-10">{tabs.find((t) => t.id === tab)!.desc}</p>

        <div className="grid md:grid-cols-3 gap-4">
          <AnimatePresence mode="wait">
            {plans.map((p, i) => (
              <PlanCard key={`${tab}-${p.id}`} p={p} i={i} kind={tab === 'management' ? 'Management' : 'Consulenza'} />
            ))}
          </AnimatePresence>
        </div>

        {/* servizi singoli */}
        <div id="singoli" className="mt-24 scroll-mt-28">
          <SectionHead
            eyebrow="Anche senza abbonamento"
            title="Servizi"
            accent="singoli."
            subtitle="Ti serve solo una cosa? Prendi solo quella."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {singleServices.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.06, ease }}
              >
                <Glass className="h-full rounded-[24px] p-6 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold text-white !text-left">{s.name}</h3>
                    <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white">
                      {priceLabel(s.price)}
                      {s.price && s.unit ? <span className="text-white/50 font-normal">{s.unit}</span> : null}
                    </span>
                  </div>
                  <p className="mt-2 text-white/55 text-sm leading-relaxed">{s.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-2 text-white/70">
                        <Check className="w-3.5 h-3.5 mt-1 shrink-0 text-cyan-300" /> {x}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={wa(`Ciao FutureCraft, vorrei informazioni su: ${s.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm text-cyan-200 hover:text-white transition-colors"
                  >
                    Chiedi informazioni <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </Glass>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-white/35">Prezzi IVA esclusa. Il preventivo finale dipende da quantità e distanza.</p>
        </div>
      </div>
    </section>
  );
}
