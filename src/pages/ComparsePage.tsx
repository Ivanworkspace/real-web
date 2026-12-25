import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Play, Volume2, VolumeX } from 'lucide-react';
import { Aurora, Eyebrow, SectionHead } from '../components/glass/Glass';
import { Seo } from '../components/Seo';
import { comparsaPhoto, comparseShowreel, comparseVideos, ComparsaVideo } from '../data/comparse';
import { servicePath, services, serviceWhatsApp } from '../data/services';
import { ServiceCta } from '../components/ServiceBlocks';

const ease = [0.2, 0.8, 0.2, 1] as const;

/** Un solo video alla volta con l'audio */
function pauseOthers(current: HTMLVideoElement) {
  document.querySelectorAll('video').forEach((v) => {
    if (v !== current && !v.muted) v.pause();
  });
}

function Showreel({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.currentTime = 0;
      pauseOthers(v);
      v.play().catch(() => undefined);
    } else {
      v.muted = true;
      if (v.paused) v.play().catch(() => undefined);
    }
    setMuted(v.muted);
  };
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[30px] border border-white/15 bg-black">
      <video ref={ref} src={src} poster={poster} muted autoPlay loop playsInline preload="metadata" aria-label="Esempi del servizio comparse e frontman" className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md hover:bg-black/80 transition-colors"
      >
        {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        {muted ? 'Ascolta la voce' : 'Togli l’audio'}
      </button>
    </div>
  );
}

function VideoCard({ v }: { v: ComparsaVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const play = () => {
    setStarted(true);
    ref.current?.play().catch(() => undefined);
  };
  return (
    <div>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] border border-white/10 bg-black">
        <video
          ref={ref}
          src={v.src}
          poster={v.poster}
          playsInline
          preload="none"
          controls={started}
          onPlay={(e) => pauseOthers(e.currentTarget)}
          aria-label={`Video per ${v.client}`}
          className="h-full w-full object-cover"
        />
        {!started && (
          <button type="button" onClick={play} aria-label={`Guarda il video per ${v.client}`} className="group absolute inset-0 flex items-end justify-start p-3 md:p-4 hover:bg-black/15 transition-colors">
            <span className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-white/90 text-gray-900 transition-transform group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white !text-left">{v.client}</h3>
      <p className="mt-0.5 text-sm text-cyan-200/80">{v.sector}</p>
      <p className="mt-2 text-sm text-white/60 leading-relaxed">{v.text}</p>
    </div>
  );
}

const service = services.find((s) => s.slug === 'comparse')!;

export function ComparsePage() {
  return (
    <div className="relative">
      <Seo
        title="Comparse e frontman per i video della tua attività | FutureCraft"
        description="Non vuoi metterci la faccia? Con il servizio comparse e frontman di FutureCraft qualcuno parla e presenta al posto tuo. Guarda i video girati per i nostri clienti."
        path={servicePath(service.slug)}
      />

      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-5 overflow-hidden">
        <Aurora className="opacity-60" />
        <div className="relative max-w-6xl mx-auto">
          <Link to="/servizi" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Tutti i servizi
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              <Eyebrow>Servizio comparse e frontman</Eyebrow>
              <h1 className="mt-6 text-5xl md:text-7xl font-semibold text-white leading-[1.02] tracking-tight !text-left">
                {service.title} <span className="font-serif italic font-normal text-cyan-200">{service.accent}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base md:text-lg text-white/65 leading-relaxed">
                {service.intro}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href={serviceWhatsApp(service.name)} target="_blank" rel="noopener noreferrer" className="btn-light">
                  <MessageCircle className="w-4 h-4" /> Chiedi il servizio
                </a>
                <a href="#video" onClick={(e) => { e.preventDefault(); document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' }); }} className="text-white/70 hover:text-white transition-colors">
                  Guarda gli esempi
                </a>
              </div>
            </motion.div>
            <div className="mx-auto w-full max-w-[340px]">
              <Showreel {...comparseShowreel} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 md:py-20 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 md:gap-12">
          {service.details.map((w) => (
            <div key={w.title} className="border-t border-white/15 pt-6">
              <h2 className="text-2xl font-semibold text-white !text-left">{w.title}</h2>
              <p className="mt-3 text-white/60 leading-relaxed">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="video" className="relative py-20 md:py-28 px-5 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <SectionHead align="left" eyebrow="Il servizio in pratica" title="Cinque attività," accent="cinque modi di usarlo." subtitle="Ristorante, moda, materassi, pub e pasticceria. Guardali con l’audio." />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6">
            {comparseVideos.map((v) => (
              <VideoCard key={v.id} v={v} />
            ))}
          </div>
          <div className="mt-14 flex items-center gap-4">
            <img src={comparsaPhoto} alt="Melanie" width={900} height={1184} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover object-[50%_22%] border border-white/20" />
            <p className="text-white/60">In questi video, per FutureCraft: <span className="text-white">Melanie</span></p>
          </div>
        </div>
      </section>

      <ServiceCta service={service} />
    </div>
  );
}
