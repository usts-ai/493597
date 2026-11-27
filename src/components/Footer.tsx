import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socials = [
    {
      label: 'Facebook',
      path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
    },
    {
      label: 'Instagram',
      path: 'M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5zm-4 13a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm5-8.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z',
    },
    {
      label: 'X',
      path: 'M4 4l7.5 8.5L4 20h2.5l6-6.8L18.5 20H20l-7.8-8.8L20 4h-2.5l-5.7 6.4L5.5 4H4z',
    },
  ];

  const cols = [
    {
      title: 'Découvrir',
      links: ['Services voisins', 'Location matériel', 'Wilayas', 'Catégories'],
    },
    {
      title: 'Communauté',
      links: ['Profils vérifiés', 'Avis & notes', 'Messagerie', 'Signalement'],
    },
    {
      title: 'Légal',
      links: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'],
    },
  ];

  return (
    <footer className="relative mt-8 overflow-hidden bg-[#0B1F33] text-white">
      <div className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 0%, rgba(64,224,208,0.25), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(255,165,0,0.18), transparent 45%)',
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] text-[#0B1F33] font-[Sora] font-bold text-lg">
                J
              </span>
              <span className="font-[Sora] font-bold text-2xl tracking-tight">Jiran</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mb-6">
              La plateforme qui rapproche les voisins en Algérie : services de proximité et prêt de matériel, en toute confiance.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#footer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 border border-white/12 text-white/80 hover:text-[#40E0D0] hover:border-[#40E0D0]/50 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-[Sora] font-semibold text-[#40E0D0] mb-4 text-sm tracking-wide uppercase">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#footer"
                      className="group inline-flex items-center gap-1 text-sm text-white/65 hover:text-white transition-colors"
                    >
                      <span className="h-px w-0 bg-[#FFA500] transition-all duration-300 group-hover:w-3" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45"
        >
          <p>© 2026 Jiran — Tous droits réservés · Algérie</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#40E0D0] animate-pulse" />
            Paiements locaux · DA · Boosts & abonnements
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
