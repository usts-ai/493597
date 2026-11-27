import React from 'react';
import { motion } from 'framer-motion';

interface BottomNavProps {
  active: string;
  onChange: (id: string) => void;
}

const items = [
  {
    id: 'accueil',
    label: 'Accueil',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 11.5L12 4l9 7.5" />
        <path d="M6 10.5V20h12v-9.5" />
      </svg>
    ),
  },
  {
    id: 'rechercher',
    label: 'Explorer',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3-3" />
      </svg>
    ),
  },
  {
    id: 'publier',
    label: 'Publier',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6h16v10H7l-3 3V6z" />
      </svg>
    ),
  },
  {
    id: 'profil',
    label: 'Profil',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
      </svg>
    ),
  },
];

const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pointer-events-none">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto max-w-md rounded-[1.5rem] bg-[#0B1F33]/95 backdrop-blur-xl border border-white/10 shadow-[0_-8px_40px_rgba(11,31,51,0.35)] px-2 py-2 flex items-end justify-between"
      >
        {items.map((item) => {
          const isActive = active === item.id;
          const isPublish = item.id === 'publier';
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`relative flex flex-col items-center gap-0.5 px-2 py-1 min-w-[56px] ${
                isPublish ? '-mt-5' : ''
              }`}
            >
              {isPublish ? (
                <motion.span
                  whileTap={{ scale: 0.92 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0] via-[#00BFFF] to-[#FFA500] text-[#0B1F33] shadow-lg shadow-[#00BFFF]/30"
                >
                  {item.icon}
                </motion.span>
              ) : (
                <span
                  className={`transition-colors ${
                    isActive ? 'text-[#40E0D0]' : 'text-white/50'
                  }`}
                >
                  {item.icon}
                </span>
              )}
              <span
                className={`text-[10px] font-medium ${
                  isPublish
                    ? 'text-[#40E0D0]'
                    : isActive
                    ? 'text-white'
                    : 'text-white/45'
                }`}
              >
                {item.label}
              </span>
              {isActive && !isPublish && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-[#40E0D0]"
                />
              )}
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
};

export default BottomNav;
