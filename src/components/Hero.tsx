import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HeroProps {
  wilaya: string;
  mode: 'service' | 'location';
  onModeChange: (m: 'service' | 'location') => void;
  search: string;
  onSearchChange: (v: string) => void;
}

const Hero: React.FC<HeroProps> = ({
  wilaya,
  mode,
  onModeChange,
  search,
  onSearchChange,
}) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const title = 'Trouvez un voisin. Empruntez. Échangez.';

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-[100svh] flex items-end sm:items-center overflow-hidden pt-20 pb-10"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80"
          alt="Travaux et entraide locale"
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(165deg, rgba(11,31,51,0.92) 0%, rgba(11,31,51,0.72) 45%, rgba(0,191,255,0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, #40E0D0 0%, transparent 28%), radial-gradient(circle at 80% 70%, #FFA500 0%, transparent 30%)',
          }}
        />
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 mb-4 sm:mb-6 rounded-2xl bg-white/10 border border-white/15 px-3 py-1.5 text-xs sm:text-sm text-[#40E0D0] backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFA500] animate-pulse" />
          Près de chez vous · {wilaya}
        </motion.p>

        <h1 className="font-[Sora] font-bold text-white text-[2rem] leading-[1.1] sm:text-5xl lg:text-6xl max-w-3xl mb-4 sm:mb-6">
          {title.split(' ').map((word, i, arr) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {word}
              {i < arr.length - 1 ? '\u00A0' : ''}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="text-white/75 text-sm sm:text-lg max-w-xl mb-7 sm:mb-9 leading-relaxed"
        >
          Services entre voisins et location de matériel partout en Algérie — simple, local, fiable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-xl"
        >
          <div className="flex p-1 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md mb-3 w-fit">
            {([
              { id: 'service' as const, label: 'Services' },
              { id: 'location' as const, label: 'Location' },
            ]).map((tab) => (
              <button
                key={tab.id}
                onClick={() => onModeChange(tab.id)}
                className="relative px-4 sm:px-5 py-2 text-sm font-semibold rounded-xl"
              >
                {mode === tab.id && (
                  <motion.span
                    layoutId="mode-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    mode === tab.id ? 'text-[#0B1F33]' : 'text-white/70'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-stretch gap-2 rounded-2xl bg-white p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div className="flex-1 flex items-center gap-2 px-3">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00BFFF" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3-3" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  mode === 'service'
                    ? 'Plombier, jardin, cours…'
                    : 'Perceuse, tondeuse, drone…'
                }
                className="w-full bg-transparent outline-none text-sm sm:text-base text-[#0B1F33] placeholder:text-[#0B1F33]/35 py-2.5"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="shrink-0 rounded-xl bg-[#0B1F33] hover:bg-[#00BFFF] text-white font-semibold text-sm px-4 sm:px-6 transition-colors"
            >
              Chercher
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 sm:mt-12 flex gap-6 sm:gap-10 overflow-x-auto no-scrollbar"
        >
          {[
            { n: '12k+', l: 'Annonces' },
            { n: '48', l: 'Wilayas' },
            { n: '4,8★', l: 'Confiance' },
          ].map((s) => (
            <div key={s.l} className="shrink-0">
              <p className="font-[Sora] font-bold text-2xl sm:text-3xl text-white">{s.n}</p>
              <p className="text-xs sm:text-sm text-white/55 uppercase tracking-wider">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Défiler</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
