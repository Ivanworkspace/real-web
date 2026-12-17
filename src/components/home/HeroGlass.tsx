import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Glass } from '../glass/Glass';
import { HoloGlobe } from '../three/HoloGlobe';
import { clients } from '../../data/clients';

const ease = [0.2, 0.8, 0.2, 1] as const;

export function HeroGlass() {
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 500], [1, 0]);
  const lift = useTransform(scrollY, [0, 500], [0, 120]);

  const stats = [
    { value: '3,1 Mln', label: 'visualizzazioni sul reel più visto' },
    { value: `${clients.length}+`, label: 'aziende seguite in Campania' },
    { value: '6', label: 'clienti oltre 100.000 su un video' },
  ];

  return (
    <section className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[#06070a]">
      {/* Il mondo Future Craft: globo 3D con l'anello "Digital Future Starts Here" */}
      <div className="absolute inset-0 z-0">
        <HoloGlobe />
      </div>

      {/* Velo per leggere il testo + luce colorata del nuovo stile */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-[#06070a] via-[#06070a]/55 to-transparent lg:bg-gradient-to-r lg:from-[#06070a]/95 lg:via-[#06070a]/45 lg:to-transparent"
      />
      <div aria-hidden className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-60">
        <span className="absolute -left-[10vw] -top-[12vw] w-[42vw] h-[42vw] rounded-full bg-[#0ea5b7] blur-[110px] opacity-40 max-w-none" />
        <span className="absolute right-[5vw] bottom-[-10vw] w-[34vw] h-[34vw] rounded-full bg-[#5b3df5] blur-[120px] opacity-40 max-w-none" />
      </div>
      <div aria-hidden className="absolute bottom-0 inset-x-0 h-40 z-0 pointer-events-none bg-gradient-to-t from-[#06070a] to-transparent" />

      <motion.div
        style={{ opacity: fade, y: lift }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pt-[40svh] lg:pt-32 pb-10 lg:pb-16"
      >
        <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
            <Glass hover={false} className="eyebrow !normal-case !tracking-normal !text-[13px] !font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Comunicazione e marketing per aziende
            </Glass>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="mt-7 text-[12.5vw] sm:text-7xl lg:text-[6.6rem] font-semibold text-white leading-[0.92] tracking-tight lg:!text-left"
          >
            Fatti scegliere.
            <span className="block font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-teal-200 pb-2">
              Non solo vedere.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
            className="mt-5 text-base md:text-xl text-white/65 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Il reparto comunicazione della tua azienda: strategia, video, shooting, social, siti e presenza online.
            Un solo team, risultati che puoi controllare.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="mt-8 flex flex-row flex-wrap gap-3 justify-center lg:justify-start items-center"
          >
            <Link to="/servizi#management" className="btn-light group">
              Management
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Glass as={Link} to="/servizi#consulenza" className="btn-glass">
              Consulenza
            </Glass>
            <a href="#risultati" className="hidden sm:inline-flex items-center gap-2 px-4 py-3 text-white/70 hover:text-white transition-colors text-sm">
              <Play className="w-4 h-4" /> Guarda i risultati
            </a>
          </motion.div>

          {/* barra numeri in vetro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease }}
            className="mt-12"
          >
            <Glass strong className="rounded-[26px] grid grid-cols-3 divide-x divide-white/10">
              {stats.map((s) => (
                <div key={s.label} className="px-3 py-4 md:px-6 md:py-5 text-center lg:text-left">
                  <div className="font-display text-2xl md:text-3xl font-semibold text-white">{s.value}</div>
                  <div className="mt-1 text-[11px] md:text-[13px] text-white/55 leading-snug">{s.label}</div>
                </div>
              ))}
            </Glass>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
