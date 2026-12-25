import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Glass } from '../glass/Glass';
import { Plan, priceLabel } from '../../data/offer';

const WHATSAPP = '393791408773';
const ease = [0.2, 0.8, 0.2, 1] as const;
const wa = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

/** Scheda di un piano (Management o Consulenza), usata nelle pagine dei servizi */
export function PlanCard({ p, kind, i }: { p: Plan; kind: string; i: number }) {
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
