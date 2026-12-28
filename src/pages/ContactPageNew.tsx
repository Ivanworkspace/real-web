import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Facebook, FileText, Instagram, Linkedin, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Aurora, Eyebrow, Glass, SectionHead } from '../components/glass/Glass';
import { Seo } from '../components/Seo';

const ease = [0.2, 0.8, 0.2, 1] as const;
const WHATSAPP = 'https://wa.me/393791408773';
export const PARTITA_IVA = '04873480612';

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', value: '+39 379 140 8773', note: 'Il modo più veloce per parlarci', href: WHATSAPP },
  { icon: Phone, label: 'Telefono', value: '+39 379 140 8773', note: 'Chiamaci negli orari indicati', href: 'tel:+393791408773' },
  { icon: Instagram, label: 'Instagram', value: '@future_.craft', note: 'Lavori, dietro le quinte, novità', href: 'https://www.instagram.com/future_.craft' },
  { icon: Facebook, label: 'Facebook', value: 'FutureCraft', note: 'La nostra pagina', href: 'https://www.facebook.com/share/1BGLoWPcDp/' },
  { icon: Linkedin, label: 'LinkedIn', value: 'Ivan Santantonio', note: 'Per collaborazioni professionali', href: 'https://it.linkedin.com/in/ivan-santantonio-aa7416233' },
];

const details = [
  { icon: MapPin, label: 'Dove lavoriamo', value: 'Campania, tutta Italia ed estero, anche da remoto' },
  { icon: Clock, label: 'Orari', value: 'Lun–Ven 9:00–18:00 · Sab e Dom su appuntamento' },
  { icon: FileText, label: 'Partita IVA', value: PARTITA_IVA },
];

const steps = [
  { n: '01', t: 'Ci scrivi', d: 'Su WhatsApp o al telefono, ci racconti in due righe la tua azienda.' },
  { n: '02', t: 'Ci incontriamo', d: 'Primo incontro gratuito, da te o in videochiamata.' },
  { n: '03', t: 'Ti proponiamo un piano', d: 'Cosa faremmo, in che tempi e quanto costa. Chiaro, senza impegno.' },
];

export function ContactPageNew() {
  return (
    <div className="relative min-h-screen bg-gray-900 overflow-hidden">
      <Seo
        title="Contatti · FutureCraft | Parliamo del futuro della tua azienda"
        description="Scrivici su WhatsApp o chiamaci: primo incontro gratuito, da te o in videochiamata. FutureCraft, P. IVA 04873480612."
        path="/contact"
      />
      <Aurora />

      {/* Apertura */}
      <section className="relative pt-36 md:pt-44 pb-16 px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="max-w-4xl mx-auto text-center"
        >
          <Eyebrow>Contatti</Eyebrow>
          <h1 className="mt-6 text-5xl md:text-7xl font-semibold text-white leading-[1.02] text-balance">
            Parliamo della <span className="font-serif italic font-normal text-cyan-200">tua azienda.</span>
          </h1>
          <p className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
            Raccontaci dove sei e dove vuoi arrivare. Il primo incontro è gratuito e senza impegno.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-light">
              <MessageCircle className="w-4 h-4" /> Scrivici su WhatsApp
            </a>
            <Glass as="a" href="tel:+393791408773" className="btn-glass">
              <Phone className="w-4 h-4" /> Chiamaci
            </Glass>
          </div>
        </motion.div>
      </section>

      {/* Canali */}
      <section className="relative pb-20 px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {channels.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <Glass
                as="a"
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                strong={i === 0}
                className="group flex h-full items-start justify-between gap-4 rounded-3xl p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                    <c.icon className="h-5 w-5 text-cyan-200" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-white/40">{c.label}</div>
                    <div className="mt-1 text-lg font-semibold text-white">{c.value}</div>
                    <div className="mt-1 text-sm text-white/50">{c.note}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Come funziona il primo contatto */}
      <section className="relative py-20 px-5">
        <SectionHead eyebrow="Come iniziamo" title="Tre passi," accent="nessun impegno." />
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
            >
              <Glass className="h-full rounded-3xl p-7">
                <div className="font-serif italic text-4xl text-cyan-200/80">{s.n}</div>
                <div className="mt-4 text-xl font-semibold text-white">{s.t}</div>
                <p className="mt-2 text-white/55 leading-relaxed">{s.d}</p>
              </Glass>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dati */}
      <section className="relative pt-10 pb-28 px-5">
        <Glass strong hover={false} className="max-w-6xl mx-auto rounded-[32px] p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-white/10">
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-4 md:px-8 first:md:pl-0">
                <d.icon className="mt-1 h-5 w-5 shrink-0 text-cyan-200" />
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-white/40">{d.label}</div>
                  <div className="mt-1 text-white">{d.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Glass>
      </section>
    </div>
  );
}
