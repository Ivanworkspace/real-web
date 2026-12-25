import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, MessageCircle } from 'lucide-react';
import { Aurora, Eyebrow, Glass } from '../components/glass/Glass';
import { PlanCard } from '../components/home/Offer';
import { ServiceCta } from '../components/ServiceBlocks';
import { Seo } from '../components/Seo';
import { servicePath, services, serviceWhatsApp } from '../data/services';

const ease = [0.2, 0.8, 0.2, 1] as const;

export function ServicePage() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/servizi" replace />;

  const list = (
    <ul className="space-y-4">
      {s.includes.map((x) => (
        <li key={x} className="flex gap-3 text-white/80 text-lg leading-snug">
          <Check className="w-5 h-5 mt-0.5 shrink-0 text-cyan-300" /> {x}
        </li>
      ))}
    </ul>
  );

  return (
    <div key={s.slug} className="relative">
      <Seo title={`${s.name} per la tua attività | FutureCraft`} description={s.intro} path={servicePath(s.slug)} />

      <section className="relative pt-32 pb-14 md:pt-40 md:pb-20 px-5 overflow-hidden">
        <Aurora className="opacity-60" />
        <div className="relative max-w-6xl mx-auto">
          <Link to="/servizi" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Tutti i servizi
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              <Eyebrow>{s.name}</Eyebrow>
              <h1 className="mt-6 text-5xl md:text-7xl font-semibold text-white leading-[1.02] tracking-tight !text-left">
                {s.title} <span className="font-serif italic font-normal text-cyan-200">{s.accent}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base md:text-lg text-white/65 leading-relaxed">{s.intro}</p>
              <a href={serviceWhatsApp(s.name)} target="_blank" rel="noopener noreferrer" className="btn-light mt-9">
                <MessageCircle className="w-4 h-4" /> Chiedi informazioni
              </a>
            </motion.div>
            {s.video ? (
              <div className="mx-auto w-full max-w-[320px] aspect-[9/16] overflow-hidden rounded-[30px] border border-white/15 bg-black">
                <video src={s.video.src} poster={s.video.poster} muted autoPlay loop playsInline preload="metadata" aria-label={s.video.label} className="h-full w-full object-cover" />
              </div>
            ) : (
              <Glass strong className="rounded-[30px] p-7 md:p-9">
                <h2 className="mb-6 text-2xl font-semibold text-white !text-left">Cosa comprende</h2>
                {list}
              </Glass>
            )}
          </div>
        </div>
      </section>

      {s.plans && (
        <section className="relative py-12 md:py-16 px-5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 md:gap-4">
            {s.plans.map((p, i) => (
              <PlanCard key={p.id} p={p} i={i} kind={s.name} />
            ))}
          </div>
        </section>
      )}

      {s.details.length > 0 && (
        <section className="relative py-10 md:py-16 px-5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 md:gap-12">
            {s.details.map((d) => (
              <div key={d.title} className="border-t border-white/15 pt-6">
                <h2 className="text-2xl font-semibold text-white !text-left">{d.title}</h2>
                <p className="mt-3 text-white/60 leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {s.video && (
        <section className="relative py-10 px-5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-start">
            <h2 className="text-3xl md:text-5xl font-semibold text-white !text-left">Cosa comprende</h2>
            {list}
          </div>
        </section>
      )}

      <ServiceCta service={s} />
    </div>
  );
}
