import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { clients, clientCategories, Client } from '../data/clients';

/* Tessera quadrata col logo sul colore del brand */
function LogoTile({ client, className = '' }: { client: Client; className?: string }) {
  const cover = client.fit === 'cover';
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] ${className}`}
      style={{ background: client.bg }}
    >
      <img
        src={client.logo}
        alt={client.name}
        loading="lazy"
        draggable={false}
        className={cover ? 'absolute inset-0 w-full h-full object-cover' : 'absolute inset-0 w-full h-full object-contain'}
        style={cover ? undefined : { padding: `${client.pad ?? 12}%` }}
      />
      {/* riflesso vetro */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
    </div>
  );
}

/* Nastro infinito di tessere */
function LogoRow({ items, reverse = false, duration = 60 }: { items: Client[]; reverse?: boolean; duration?: number }) {
  return (
    <div className="cs-row relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="marquee-track flex w-max"
        style={{
          animation: `cs-marquee ${duration}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {[...items, ...items].map((c, i) => (
          <div key={`${c.name}-${i}`} className="group flex-shrink-0 pr-4 md:pr-6" title={c.name}>
            <LogoTile
              client={c}
              className="w-24 h-24 md:w-32 md:h-32 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Carta con inclinazione 3D che segue il mouse */
const ClientCard = React.forwardRef<HTMLDivElement, { client: Client; index: number }>(function ClientCard({ client, index }, outerRef) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 14, y: (px - 0.5) * 14, gx: px * 100, gy: py * 100 });
  };
  const reset = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });

  return (
    <motion.div
      ref={outerRef}
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: Math.min(index, 12) * 0.035 }}
      className="[perspective:900px]"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-white/15 via-white/5 to-white/10 hover:from-cyan-400/70 hover:via-fuchsia-400/30 hover:to-teal-400/70 transition-[background] duration-500"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="relative h-full rounded-3xl bg-[#0b0d11]/90 backdrop-blur-xl p-2 md:p-3 overflow-hidden">
          {/* luce che segue il mouse */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(260px circle at ${tilt.gx}% ${tilt.gy}%, rgba(34,211,238,0.18), transparent 60%)`,
            }}
          />
          <div style={{ transform: 'translateZ(30px)' }}>
            <LogoTile client={client} className="aspect-square w-full" />
          </div>
          <div className="relative mt-2 md:mt-3 px-1" style={{ transform: 'translateZ(20px)' }}>
            <h4 className="!text-left text-white font-semibold text-xs md:text-sm leading-tight">{client.name}</h4>
            <p className="text-gray-400 text-[11px] md:text-xs mt-0.5">{client.sector}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export function ClientsShowcase({
  title = 'Hanno scelto Future Craft',
  subtitle = 'Ristoranti, negozi, eventi e attività che crescono con noi ogni giorno.',
  showGrid = true,
}: {
  title?: string;
  subtitle?: string;
  showGrid?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof clientCategories)[number]>('Tutti');
  const half = Math.ceil(clients.length / 2);
  const rowA = clients.slice(0, half);
  const rowB = clients.slice(half);

  const visible = useMemo(
    () => (filter === 'Tutti' ? clients : clients.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <div className="relative">
      {/* Intestazione */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8 md:mb-12 px-4"
      >
        <div className="glass eyebrow mb-5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          <span>
            {clients.length}+ brand che si fidano di noi
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-semibold text-white mb-4">{title}</h2>
        <p className="text-base md:text-lg text-white/60 max-w-2xl mx-auto">{subtitle}</p>
      </motion.div>

      {/* Due nastri in direzioni opposte */}
      <div className="relative -mx-4 md:mx-0">
        <LogoRow items={rowA} duration={70} />
        <LogoRow items={rowB} reverse duration={80} />
      </div>

      {showGrid && (
        <div className="mt-12 md:mt-16">
          {/* Filtri */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 px-2">
            {clientCategories.map((cat) => {
              const active = cat === filter;
              const count = cat === 'Tutti' ? clients.length : clients.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-gray-900' : 'glass text-white/75 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cs-filter"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {cat} <span className={active ? 'text-gray-500' : 'text-white/40'}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Muro dei loghi */}
          <motion.div layout className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 md:gap-4">
            <AnimatePresence mode="popLayout">
              {visible.map((c, i) => (
                <ClientCard key={c.name} client={c} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      <style>{`
        @keyframes cs-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .cs-row:hover .marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .cs-row .marquee-track { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
