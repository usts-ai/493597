import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ListingCard from '../components/ListingCard';
import BottomNav from '../components/BottomNav';
import {
  listings,
  rentalCategories,
  serviceCategories,
  stats,
  wilayas,
  ListingType,
} from '../data/mock';

const HomePage: React.FC = () => {
  const [wilaya, setWilaya] = useState('Alger');
  const [mode, setMode] = useState<ListingType>('service');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [nav, setNav] = useState('accueil');

  const categories = mode === 'service' ? serviceCategories : rentalCategories;

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      if (l.type !== mode) return false;
      if (category && l.category !== categories.find((c) => c.id === category)?.label) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${l.title} ${l.category} ${l.commune} ${l.wilaya}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mode, category, search, categories]);

  const boosted = useMemo(
    () => listings.filter((l) => l.boosted && l.type === mode),
    [mode]
  );

  return (
    <div className="min-h-screen bg-[#F3FAFC] text-[#0B1F33] font-[Manrope] pb-24 md:pb-0 overflow-x-hidden">
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at top left, rgba(64,224,208,0.18), transparent 40%), radial-gradient(ellipse at bottom right, rgba(255,165,0,0.12), transparent 35%), linear-gradient(180deg, #E8F7FA 0%, #F3FAFC 35%, #F7F1E8 100%)',
        }}
      />

      <div className="relative z-10">
        <Header wilaya={wilaya} onWilayaChange={setWilaya} wilayas={wilayas} />
        <Hero
          wilaya={wilaya}
          mode={mode}
          onModeChange={(m) => {
            setMode(m);
            setCategory(null);
          }}
          search={search}
          onSearchChange={setSearch}
        />

        <section className="relative -mt-4 sm:-mt-8 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 snap-x">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setCategory(null)}
                className={`snap-start shrink-0 rounded-2xl px-4 py-2.5 text-sm font-semibold border transition-all ${
                  !category
                    ? 'bg-[#0B1F33] text-white border-[#0B1F33]'
                    : 'bg-white/80 text-[#0B1F33]/70 border-[#DEB887]/40 hover:border-[#40E0D0]'
                }`}
              >
                Tout
              </motion.button>
              {categories.map((c) => (
                <motion.button
                  key={c.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setCategory(c.id === category ? null : c.id)}
                  className={`snap-start shrink-0 rounded-2xl px-4 py-2.5 text-sm font-semibold border transition-all ${
                    category === c.id
                      ? 'text-[#0B1F33] border-transparent'
                      : 'bg-white/80 text-[#0B1F33]/70 border-[#DEB887]/40 hover:border-[#40E0D0]'
                  }`}
                  style={
                    category === c.id
                      ? { background: `linear-gradient(135deg, ${c.color}, #92FE9D)` }
                      : undefined
                  }
                >
                  {c.label}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-14">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#00BFFF] font-semibold mb-1">
                Mise en avant
              </p>
              <h2 className="font-[Sora] font-bold text-2xl sm:text-3xl text-[#0B1F33]">
                Annonces boostées
              </h2>
            </div>
            <a
              href="#annonces"
              className="hidden sm:inline-flex text-sm font-semibold text-[#00BFFF] hover:text-[#FFA500] transition-colors"
            >
              Voir tout →
            </a>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {boosted.map((l, i) => (
              <ListingCard key={l.id} listing={l} index={i} featured />
            ))}
          </div>
        </section>

        <section id="annonces" className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#FFA500] font-semibold mb-1">
                Près de {wilaya}
              </p>
              <h2 className="font-[Sora] font-bold text-2xl sm:text-3xl text-[#0B1F33]">
                {mode === 'service' ? 'Services entre voisins' : 'Location & prêt de matériel'}
              </h2>
            </div>
            <p className="text-sm text-[#0B1F33]/50">
              {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${category}-${search}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            >
              {filtered.map((l, i) => (
                <ListingCard key={l.id} listing={l} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-[1.5rem] border border-dashed border-[#DEB887] bg-white/60 px-6 py-16 text-center"
            >
              <p className="font-[Sora] font-semibold text-lg mb-2">Aucune annonce trouvée</p>
              <p className="text-sm text-[#0B1F33]/55">
                Essayez une autre catégorie ou un autre mot-clé autour de {wilaya}.
              </p>
            </motion.div>
          )}
        </section>

        <section id="location" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0B1F33] text-white">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  'linear-gradient(120deg, rgba(64,224,208,0.35), transparent 45%), linear-gradient(300deg, rgba(255,165,0,0.25), transparent 40%)',
              }}
            />
            <div className="relative grid lg:grid-cols-2 gap-8 p-6 sm:p-10 lg:p-12 items-center">
              <div>
                <p className="text-[#40E0D0] text-xs uppercase tracking-[0.2em] font-semibold mb-3">
                  Deux univers, une app
                </p>
                <h2 className="font-[Sora] font-bold text-2xl sm:text-4xl leading-tight mb-4">
                  Besoin d&apos;un coup de main ou d&apos;un outil pour le week-end ?
                </h2>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
                  Publiez une annonce, filtrez par wilaya, commune ou quartier, discutez en messagerie et réservez en dinars.
                </p>
                <div className="flex flex-wrap gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMode('service');
                      setCategory(null);
                      document.getElementById('annonces')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-2xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-[#0B1F33] font-semibold text-sm px-5 py-3"
                  >
                    Explorer les services
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMode('location');
                      setCategory(null);
                      document.getElementById('annonces')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-2xl border border-white/25 bg-white/5 hover:bg-white/10 font-semibold text-sm px-5 py-3 transition-colors"
                  >
                    Louer du matériel
                  </motion.button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80',
                    label: 'Travaux',
                  },
                  {
                    img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80',
                    label: 'Outillage',
                  },
                  {
                    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
                    label: 'Jardin',
                  },
                  {
                    img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80',
                    label: 'Manutention',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                    className={`relative overflow-hidden rounded-2xl ${i % 2 === 1 ? 'mt-4' : ''}`}
                  >
                    <img
                      src={item.img}
                      alt={item.label}
                      className="h-28 sm:h-36 w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-sm font-semibold">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="confiance" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 mb-8">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#00BFFF] font-semibold mb-2">
              Confiance & monétisation
            </p>
            <h2 className="font-[Sora] font-bold text-2xl sm:text-4xl text-[#0B1F33] mb-3">
              Une communauté fiable, prête à grandir
            </h2>
            <p className="text-[#0B1F33]/60 max-w-2xl mx-auto text-sm sm:text-base">
              Profils vérifiés, avis mutuels, signalement, boosts d&apos;annonces et abonnements pour prestataires et loueurs.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-[1.35rem] bg-white border border-[#DEB887]/35 px-4 py-6 text-center shadow-[0_10px_30px_rgba(11,31,51,0.05)]"
              >
                <p className="font-[Sora] font-bold text-2xl sm:text-3xl bg-gradient-to-r from-[#00BFFF] to-[#40E0D0] bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-xs sm:text-sm text-[#0B1F33]/55 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                title: 'Profils vérifiés',
                desc: 'Badges de fiabilité et notations croisées après chaque échange.',
                accent: '#40E0D0',
              },
              {
                title: 'Messagerie & alertes',
                desc: 'Échanges sécurisés et notifications push pour ne rien manquer.',
                accent: '#00BFFF',
              },
              {
                title: 'Boosts & abonnements',
                desc: 'Visibilité premium, quotas et paiements locaux en dinars.',
                accent: '#FFA500',
              },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-[1.35rem] bg-white/80 border border-[#DEB887]/30 p-5 sm:p-6 hover:border-transparent transition-all"
                style={{ boxShadow: 'inset 0 0 0 0 transparent' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `inset 0 0 0 2px ${f.accent}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'inset 0 0 0 0 transparent';
                }}
              >
                <div
                  className="mb-4 h-10 w-10 rounded-2xl flex items-center justify-center"
                  style={{ background: `${f.accent}33` }}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: f.accent }} />
                </div>
                <h3 className="font-[Sora] font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-[#0B1F33]/60 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <Footer />
        <BottomNav active={nav} onChange={setNav} />
      </div>
    </div>
  );
};

export default HomePage;
