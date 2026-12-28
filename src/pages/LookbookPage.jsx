import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { BRAND_IMAGES, HERO_CAMPAIGNS, LOOKBOOK_HIGHLIGHTS } from '../data/catalog';
import { EASE_PREMIUM, fadeUpItem, modalBackdropVariants, staggerContainer } from '../animations/variants';

export function LookbookPage() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="pt-26 pb-24 bg-[#080D0A] min-h-screen">
      {/* Editorial Hero Banner */}
      <section className="relative h-[58vh] min-h-[420px] flex items-end overflow-hidden border-b border-white/10">
        <img
          src={HERO_CAMPAIGNS[0].image}
          alt="MADRO Season 04 Editorial Lookbook"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/50 to-[#080D0A]/45" />
        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-12">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#D6A63B] uppercase mb-2">
            SEASON 04 CAMPAIGN
          </p>
          <h1 className="font-display font-black italic text-5xl sm:text-7xl text-white uppercase leading-[0.88]">
            THE MADRO <span className="text-gold-gradient">LOOKBOOK.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#F2EEE4]/85 max-w-lg mt-3">
            Real people. Real style. Shot across misty mountain passes and nocturnal concrete streets.
          </p>
        </div>
      </section>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 space-y-16">
        {/* Editorial Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#D6A63B] uppercase">
              CHAPTER I // ALPINE NOIR
            </span>
            <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.92]">
              SILHOUETTES BUILT FOR PRESENCE.
            </h2>
            <p className="text-sm sm:text-base text-[#A6AAA5] leading-relaxed">
              Heavyweight 260gsm drop-shoulder tees and 420gsm French terry hoodies designed to hold structure in motion—moving seamlessly from high-altitude mist to city asphalt.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase transition-colors"
            >
              <span>SHOP THE LOOKS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[3/4]">
              <img
                src={BRAND_IMAGES.maleMountain}
                alt="Male streetwear model in alpine mountain setting"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] translate-y-6">
              <img
                src={BRAND_IMAGES.streetLifestyle}
                alt="Nocturnal streetwear editorial look"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full Gallery Grid */}
        <div className="pt-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D6A63B] uppercase">
                EDITORIAL FRAMES
              </p>
              <h2 className="font-display font-black italic text-3xl sm:text-4xl text-white uppercase">
                CAMPAIGN GALLERY
              </h2>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {LOOKBOOK_HIGHLIGHTS.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUpItem}
                onClick={() => setLightbox(item)}
                className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#D6A63B]/65 bg-[#101812] cursor-pointer"
              >
                <div className="aspect-[3/3.7] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-107"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/15 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#080D0A]/70 border border-white/15 flex items-center justify-center text-[#F2EEE4] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4 text-[#D6A63B]" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[10px] font-bold tracking-[0.22em] text-[#D6A63B] uppercase">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white uppercase mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A6AAA5] mt-1">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[85] bg-black/88 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[#101812] border border-[#D6A63B]/35"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close frame"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#080D0A]/80 border border-white/15 flex items-center justify-center text-white hover:text-[#F1CC70] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[72vh] object-cover"
              />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.22em] text-[#D6A63B] uppercase">
                    {lightbox.tag}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white uppercase">
                    {lightbox.title}
                  </h3>
                  <p className="text-xs text-[#A6AAA5]">{lightbox.caption}</p>
                </div>
                <Link
                  to="/shop"
                  className="px-5 py-2.5 rounded-full bg-[#D6A63B] text-[#080D0A] text-xs font-bold tracking-wider uppercase shrink-0"
                >
                  Shop Drop
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
