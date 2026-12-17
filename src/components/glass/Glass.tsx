import React from 'react';
import { motion } from 'framer-motion';

/** Pannello in vetro liquido con luce che segue il mouse */
export function Glass({
  as: Tag = 'div',
  className = '',
  strong = false,
  hover = true,
  children,
  ...rest
}: {
  as?: any;
  className?: string;
  strong?: boolean;
  hover?: boolean;
  children?: React.ReactNode;
} & Record<string, any>) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      onMouseMove={hover ? onMove : undefined}
      className={`glass ${strong ? 'glass-strong' : ''} ${hover ? 'glass-hover' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Etichetta sopra i titoli di sezione */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="glass eyebrow">
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(103,232,249,0.7)]" />
      {children}
    </span>
  );
}

/** Intestazione di sezione: etichetta, titolo con parola in corsivo, sottotitolo */
export function SectionHead({
  eyebrow,
  title,
  accent,
  after,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  after?: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const center = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className={`${center ? 'text-center mx-auto' : 'text-left'} max-w-3xl mb-12 md:mb-16`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={`mt-6 text-4xl md:text-6xl font-semibold text-white leading-[1.02] text-balance ${center ? '' : '!text-left'}`}>
        {title}
        {accent && <span className="font-serif italic font-normal text-cyan-200"> {accent}</span>}
        {after && <> {after}</>}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base md:text-lg text-white/60 leading-relaxed ${center ? 'mx-auto' : ''} max-w-2xl`}>{subtitle}</p>
      )}
    </motion.div>
  );
}

/** Sfondo aurora: macchie di colore sfocate che si muovono piano */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div className={`aurora ${className}`} aria-hidden>
      <span style={{ width: '46vw', height: '46vw', left: '-8vw', top: '-10vw', background: '#0ea5b7' }} />
      <span style={{ width: '38vw', height: '38vw', right: '-6vw', top: '8vw', background: '#5b3df5', animationDelay: '-7s' }} />
      <span style={{ width: '30vw', height: '30vw', left: '30vw', bottom: '-14vw', background: '#14b8a6', animationDelay: '-13s' }} />
    </div>
  );
}
