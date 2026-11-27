import React from 'react';
import { motion } from 'framer-motion';
import { Listing } from '../data/mock';

interface ListingCardProps {
  listing: Listing;
  index?: number;
  featured?: boolean;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, index = 0, featured = false }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[1.35rem] bg-white border border-[#DEB887]/35 shadow-[0_10px_40px_rgba(11,31,51,0.06)] hover:shadow-[0_18px_50px_rgba(0,191,255,0.15)] transition-shadow duration-500 ${
        featured ? 'min-w-[260px] sm:min-w-[300px] snap-start' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'h-44' : 'h-40 sm:h-48'}`}>
        <img
          src={listing.image}
          alt={listing.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/70 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide rounded-lg ${
              listing.type === 'service'
                ? 'bg-[#00BFFF] text-white'
                : 'bg-[#FFA500] text-[#0B1F33]'
            }`}
          >
            {listing.type === 'service' ? 'Service' : 'Location'}
          </span>
          {listing.boosted && (
            <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide rounded-lg bg-gradient-to-r from-[#40E0D0] to-[#92FE9D] text-[#0B1F33]">
              Boost
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <span className="text-white text-xs font-medium drop-shadow">{listing.distance}</span>
          <span className="flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-semibold text-[#0B1F33]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#FFA500">
              <path d="M12 2l2.9 6.6L22 10l-5 4.6L18.2 22 12 18.2 5.8 22 7 14.6 2 10l7.1-1.4L12 2z" />
            </svg>
            {listing.rating}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#00BFFF] font-semibold mb-1">
          {listing.category}
        </p>
        <h3 className="font-[Sora] font-semibold text-[#0B1F33] text-[15px] sm:text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#00BFFF] transition-colors">
          {listing.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-[#0B1F33]/55 mb-3">
          <span>{listing.commune}</span>
          <span className="h-1 w-1 rounded-full bg-[#DEB887]" />
          <span>{listing.wilaya}</span>
          {listing.verified && (
            <>
              <span className="h-1 w-1 rounded-full bg-[#DEB887]" />
              <span className="inline-flex items-center gap-0.5 text-[#40E0D0] font-medium">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4L2 12l3-3V5h4l3-3z" />
                </svg>
                Vérifié
              </span>
            </>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-[Sora] font-bold text-lg text-[#0B1F33]">
              {listing.price}
              <span className="text-xs font-medium text-[#0B1F33]/50 ml-1">DA</span>
            </p>
            <p className="text-[11px] text-[#0B1F33]/45">{listing.unit.replace('DA / ', '')}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="shrink-0 rounded-xl bg-[#0B1F33] text-white text-xs font-semibold px-3.5 py-2.5 hover:bg-[#00BFFF] transition-colors"
          >
            Contacter
          </motion.button>
        </div>
        <p className="mt-3 text-[11px] text-[#0B1F33]/40">
          par {listing.author} · {listing.reviews} avis
        </p>
      </div>
    </motion.article>
  );
};

export default ListingCard;
