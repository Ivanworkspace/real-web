import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Aurora, Eyebrow, Glass } from './glass/Glass';
import { Service, servicePath, services, serviceWhatsApp } from '../data/services';

const ease = [0.2, 0.8, 0.2, 1] as const;

/** Griglia di soli pulsanti: ogni servizio porta alla sua pagina */
export function ServiceButtons() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {services.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, delay: (i % 4) * 0.05, ease }}
          className={s.wide ? 'lg:col-span-2' : ''}
        >
          <Glass
            as={Link}
            to={servicePath(s.slug)}
            className="group h-full rounded-[24px] p-4 sm:p-6 flex items-center sm:flex-col sm:items-start gap-4 sm:min-h-[190px]"
          >
            <span className="glass w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-cyan-200">
              <s.icon className="w-5 h-5" />
            </span>
            <span className="flex-1 sm:flex-none sm:mt-auto text-lg sm:text-xl font-semibold text-white leading-snug text-left">{s.name}</span>
            <span className="inline-flex items-center gap-1.5 text-sm text-cyan-200 group-hover:text-white transition-colors">
              Scopri <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Glass>
        </motion.div>
      ))}
    </div>
  );
}

/** Grande invito a contattarci, in fondo a ogni pagina servizio */
export function ServiceCta({ service }: { service: Service }) {
  return (
    <section className="relative py-20 md:py-32 px-5 overflow-hidden">
      <Aurora />
      <div className="relative max-w-6xl mx-auto">
        <Glass strong hover={false} className="rounded-[36px] px-6 py-14 md:px-16 md:py-24 text-center">
          <Eyebrow>Primo incontro gratuito</Eyebrow>
          <h2 className="mt-6 !text-4xl md:!text-7xl font-semibold text-white !leading-[1.04] text-balance">{service.cta}</h2>
          <p className="mt-5 text-white/65 max-w-xl mx-auto text-lg">
            Scrivici che attività hai e cosa ti serve. Ti rispondiamo con una proposta e un preventivo chiaro.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={serviceWhatsApp(service.name)} target="_blank" rel="noopener noreferrer" className="btn-light justify-center whitespace-nowrap !text-base md:!text-lg !px-6 md:!px-9 !py-5">
              <MessageCircle className="w-5 h-5" /> Scrivici su WhatsApp
            </a>
            <Glass as="a" href="tel:+393791408773" className="btn-glass justify-center !text-lg !px-9 !py-5">
              <Phone className="w-5 h-5" /> Chiamaci
            </Glass>
          </div>
        </Glass>
      </div>
    </section>
  );
}
