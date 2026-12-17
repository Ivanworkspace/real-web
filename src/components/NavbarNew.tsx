import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Servizi', path: '/servizi' },
  { name: 'Chi siamo', path: '/about' },
  { name: 'Contatti', path: '/contact' },
];

/** Barra di navigazione a pillola in vetro liquido, sospesa sopra la pagina */
export function NavbarNew() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const isActive = (path: string) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-0 inset-x-0 z-fixed-nav px-3 md:px-6 pt-3 md:pt-4"
    >
      <nav
        aria-label="Menu principale"
        className={`glass mx-auto max-w-6xl rounded-full flex items-center justify-between pl-3 pr-2 py-2 transition-all duration-500 ${
          scrolled ? 'glass-strong' : ''
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5 pl-1" aria-label="FutureCraft, home">
          <img src="/images/favicon.png" alt="" className="w-8 h-8 object-contain" />
          <span className="font-display text-[17px] font-semibold text-white tracking-tight">FutureCraft</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const on = isActive(item.path);
            return (
              <Link key={item.path} to={item.path} className="relative px-4 py-2 text-sm">
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className={`relative ${on ? 'text-white' : 'text-white/65 hover:text-white'} transition-colors`}>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden sm:inline-flex btn-light !py-2.5 !px-5 text-sm group">
            Avvia il tuo progetto <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-11 h-11 rounded-full flex items-center justify-center bg-white/10 border border-white/15"
            aria-label={open ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass glass-strong mx-auto max-w-6xl mt-2 rounded-[28px] p-3"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-5 py-3.5 rounded-2xl text-lg ${isActive(item.path) ? 'bg-white/10 text-white' : 'text-white/75'}`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-light w-full justify-center mt-2">
              Avvia il tuo progetto
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
