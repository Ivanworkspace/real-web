import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ClientsShowcase } from './ClientsShowcase';
import { 
  TrendingUp, 
  Users, 
  Target,
  Instagram,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  DollarSign,
  LineChart,
  Star
} from 'lucide-react';


const results = [
  {
    icon: TrendingUp,
    stat: '+140%',
    label: 'Crescita Fatturato Medio',
    color: 'from-green-400 to-emerald-500'
  },
  {
    icon: Users,
    stat: '+180%',
    label: 'Aumento Follower',
    color: 'from-cyan-400 to-teal-400'
  },
  {
    icon: Instagram,
    stat: '+160%',
    label: 'Engagement Rate',
    color: 'from-pink-400 to-rose-500'
  },
  {
    icon: DollarSign,
    stat: '+90%',
    label: 'ROI Campagne',
    color: 'from-yellow-400 to-amber-500'
  }
];

const services = [
  'Strategia Social Media Personalizzata',
  'Content Creation Professionale',
  'Gestione Community',
  'Advertising Targetizzato',
  'Analisi Performance & Report',
  'Consulenza Brand Identity'
];

export function SocialMediaSection() {
  return (
    <section className="relative py-16 md:py-32 overflow-x-hidden bg-gradient-to-b from-gray-900 via-cyan-900/10 to-gray-900">
      {/* Pattern decorativo */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6, 182, 212, 0.4) 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-content container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 backdrop-blur-xl border border-cyan-500/30 rounded-full px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6"
          >
            <Instagram className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
            <span className="text-cyan-300 font-semibold text-sm md:text-base">Social Media Manager</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 px-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200">
              Risultati Concreti
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400">
              Sui Social e Sul Fatturato
            </span>
          </h2>

          <p className="text-base md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
            Non solo follower, ma <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 font-bold">risultati misurabili</span> che 
            impattano direttamente sul <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 font-bold">tuo business</span>
          </p>
        </motion.div>

        {/* Loghi Clienti */}
        <div className="mb-16 md:mb-24">
          <ClientsShowcase />
        </div>

        {/* Risultati */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-20 px-2 md:px-0"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-8 md:mb-12 px-4">
            I Nostri Risultati Parlano Chiaro
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 max-w-6xl mx-auto">
            {results.map((result, index) => (
              <motion.div
                key={result.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${result.color} blur-lg md:blur-xl opacity-0 group-hover:opacity-50 transition-opacity`} />
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-white/10 rounded-xl md:rounded-2xl p-4 md:p-6 text-center">
                  <div className={`inline-flex p-2 md:p-3 rounded-lg md:rounded-xl bg-gradient-to-r ${result.color} mb-2 md:mb-4`}>
                    <result.icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                  <div className={`text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${result.color} mb-1 md:mb-2`}>
                    {result.stat}
                  </div>
                  <div className="text-gray-300 text-xs md:text-sm leading-tight">{result.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Consulenza Gratuita CTA - Migliorata */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-teal-500 blur-2xl md:blur-3xl opacity-20" />
          <div className="relative bg-gradient-to-br from-cyan-900/30 to-teal-900/30 backdrop-blur-xl border-2 border-cyan-500/30 rounded-2xl md:rounded-3xl p-6 md:p-12 overflow-hidden mx-2 md:mx-0">
            {/* Decorazione angolo */}
            <div className="absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 bg-gradient-to-br from-cyan-500 to-teal-500 blur-2xl md:blur-3xl opacity-10" />
            
            <div className="relative z-content grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
              {/* Left Side */}
              <div>
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-cyan-400 animate-pulse" />
                  <span className="text-cyan-400 font-bold text-sm md:text-lg">OFFERTA ESCLUSIVA</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
                  Consulenza Strategica
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">
                    100% Gratuita
                  </span>
                </h3>

                <p className="text-base md:text-xl text-gray-300 mb-6 md:mb-8 leading-relaxed">
                  Scopri come possiamo <span className="text-cyan-400 font-bold">aumentare il tuo fatturato</span> attraverso 
                  una strategia social personalizzata, proprio come abbiamo fatto con i nostri clienti che hanno 
                  raggiunto una <span className="text-green-400 font-bold">crescita media del +140%</span>.
                </p>

                <div className="space-y-2 md:space-y-3 mb-6 md:mb-8">
                  {services.map((service, index) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="flex items-center gap-2 md:gap-3"
                    >
                      <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-white" />
                      </div>
                      <span className="text-gray-200 text-sm md:text-base">{service}</span>
                    </motion.div>
                  ))}
                </div>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative w-full md:w-auto"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full blur opacity-70 group-hover:opacity-100 transition duration-300" />
                    <div className="relative flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full text-white font-bold text-base md:text-lg">
                      <Target className="w-5 h-5 md:w-6 md:h-6" />
                      <span className="hidden sm:inline">Richiedi Consulenza Gratuita</span>
                      <span className="sm:hidden">Consulenza Gratuita</span>
                      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.button>
                </Link>

                <p className="text-gray-400 text-xs md:text-sm mt-3 md:mt-4 text-center md:text-left">
                  🎯 Nessun impegno • 💡 Strategie concrete • 📊 Piano personalizzato
                </p>
              </div>

              {/* Right Side - Highlight */}
              <div className="space-y-4 md:space-y-6">
                {/* Focus Fatturato */}
                <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border-2 border-green-500/30 rounded-xl md:rounded-2xl p-4 md:p-6">
                  <DollarSign className="w-10 h-10 md:w-12 md:h-12 text-green-400 mb-3 md:mb-4" />
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
                    Focus Sul Fatturato
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                    Non ci limitiamo ai "mi piace". Ti aiutiamo a <span className="text-green-400 font-bold">trasformare follower in clienti paganti</span> e 
                    a costruire una strategia che impatti direttamente sulle tue vendite.
                  </p>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-2">
                      +140%
                    </div>
                    <div className="text-sm text-gray-400">Crescita Fatturato Media Clienti</div>
                  </div>
                </div>

                {/* Strategia Personalizzata */}
                <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border-2 border-cyan-500/30 rounded-2xl p-6">
                  <Instagram className="w-12 h-12 text-cyan-400 mb-4" />
                  <h4 className="text-2xl font-bold text-white mb-3">
                    Strategia Personalizzata
                  </h4>
                  <p className="text-gray-300 leading-relaxed">
                    Ogni business è unico. Creiamo una <span className="text-cyan-400 font-bold">strategia su misura</span> basata 
                    sui tuoi obiettivi, target e settore, proprio come abbiamo fatto con successo per oltre 50 clienti.
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex-1">
                      <div className="text-2xl font-bold text-cyan-400">50+</div>
                      <div className="text-xs text-gray-400">Clienti Soddisfatti</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-2xl font-bold text-cyan-400">+180%</div>
                      <div className="text-xs text-gray-400">Crescita Media Follower</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CSS per lo scroll infinito e prospettiva 3D */}
      <style>{`
        @keyframes scroll-logos {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-33.333%));
          }
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        /* Pausa animazione al hover */
        .overflow-hidden:hover [style*="animation"] {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}
