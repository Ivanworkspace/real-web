import React from 'react';
import { motion } from 'framer-motion';
import { Navigate, useLocation } from 'react-router-dom';
import { Aurora } from '../components/glass/Glass';
import { FinalCta, Method } from '../components/home/Sections';
import { ServiceButtons } from '../components/ServiceBlocks';
import { Seo } from '../components/Seo';
import { servicePath, services } from '../data/services';

const ease = [0.2, 0.8, 0.2, 1] as const;

export function ServicesPage() {
  // I vecchi link tipo /servizi#management aprono la pagina del servizio
  const old = useLocation().hash.slice(1);
  if (services.some((s) => s.slug === old)) return <Navigate to={servicePath(old)} replace />;

  return (
    <div className="relative">
      <Seo
        title="Servizi · Management, shooting, comparse, siti e tour virtuali | FutureCraft"
        description="Management, consulenza, shooting foto e video, comparse e frontman, social, brand identity, siti e app, presenza su Google e tour virtuali 360°."
        path="/servizi"
      />
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-28 px-5 overflow-hidden">
        <Aurora />
        <div className="relative max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="text-center mb-12 md:mb-16">
            <h1 className="text-5xl md:text-8xl font-semibold text-white leading-[0.95] tracking-tight">
              I nostri <span className="font-serif italic font-normal text-cyan-200">servizi.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/60 max-w-2xl mx-auto">Affidaci tutto oppure prendi solo quello che ti serve.</p>
          </motion.div>
          <ServiceButtons />
        </div>
      </section>
      <Method />
      <FinalCta />
    </div>
  );
}
