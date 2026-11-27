import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  wilaya: string;
  onWilayaChange: (w: string) => void;
  wilayas: string[];
}

const Header: React.FC<HeaderProps> = ({ wilaya, onWilayaChange, wilayas }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wilayaOpen, setWilayaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Services', href: '#annonces' },
    { label: 'Location', href: '#location' },
    { label: 'Confiance', href: '#confiance' },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B1F33]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(11,31,51,0.18)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#accueil" className="flex items-center gap-2 group">
            <motion.span
              whileHover={{ rotate: 12, scale: 1.08 }}
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] text-[#0B1F33] font-[Sora] font-bold text-lg"
            >
              J
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FFA500] ring-2 ring-white" />
            </motion.span>
            <div className="leading-tight">
              <span className="block font-[Sora] font-bold text-white text-lg sm:text-xl tracking-tight group-hover:text-[#40E0D0] transition-colors">
                Jiran
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-[#40E0D0]/80">
                Voisins d&apos;Algérie
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute left-4 right-4 bottom-1 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#40E0D0] to-[#FFA500] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setWilayaOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 py-2 text-xs sm:text-sm text-white transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#40E0D0" strokeWidth="2.2">
                  <path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span className="max-w-[72px] sm:max-w-none truncate">{wilaya}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </motion.button>
              <AnimatePresence>
                {wilayaOpen && (
                  <motion.ul
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-44 rounded-2xl bg-white shadow-xl border border-[#DEB887]/40 overflow-hidden z-50"
                  >
                    {wilayas.map((w) => (
                      <li key={w}>
                        <button
                          onClick={() => {
                            onWilayaChange(w);
                            setWilayaOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-[#40E0D0]/15 ${
                            w === wilaya ? 'text-[#00BFFF] font-semibold bg-[#40E0D0]/10' : 'text-[#0B1F33]'
                          }`}
                        >
                          {w}
                        </button>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 border border-white/15 text-white"
              aria-label="Notifications"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
                <path d="M10 19a2 2 0 0 0 4 0" />
              </svg>
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#FFA500]" />
            </motion.button>

            <button
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 border border-white/15 text-white"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#0B1F33]/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl text-white/90 hover:bg-white/10 hover:text-[#40E0D0] transition-colors font-medium"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
