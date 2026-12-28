import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Instagram, Play } from 'lucide-react';
import {
  BRAND,
  BRAND_IMAGES,
  COLLECTIONS,
  HERO_CAMPAIGNS,
  INSTAGRAM_GALLERY,
  LOOKBOOK_HIGHLIGHTS,
  PRODUCTS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { MountainSilhouette } from '../components/MadroLogo';
import { EASE_PREMIUM, fadeUpItem, staggerContainer } from '../animations/variants';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const pageRef = useRef(null);
  const heroBgRef = useRef(null);
  const lookbookTrackRef = useRef(null);
  const brandSectionRef = useRef(null);

  const activeHero = HERO_CAMPAIGNS[slideIdx];
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  const nextSlide = () => setSlideIdx((i) => (i + 1) % HERO_CAMPAIGNS.length);
  const prevSlide = () => setSlideIdx((i) => (i - 1 + HERO_CAMPAIGNS.length) % HERO_CAMPAIGNS.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_CAMPAIGNS.length);
    }, 6800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Hero subtle parallax on scroll
      if (heroBgRef.current) {
        gsap.to(heroBgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroBgRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Section scroll-triggered reveals
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Subtle horizontal drift on lookbook strip on desktop
      if (lookbookTrackRef.current && window.innerWidth >= 1024) {
        gsap.fromTo(
          lookbookTrackRef.current,
          { x: 24 },
          {
            x: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: lookbookTrackRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      // Brand identity background slight scale settle
      if (brandSectionRef.current) {
        gsap.fromTo(
          brandSectionRef.current,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: brandSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="overflow-hidden">
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative bg-[#080D0A] lg:bg-[#061B12] overflow-hidden lg:min-h-[94vh] lg:flex lg:items-center pt-18 sm:pt-20 lg:pt-24 pb-12 lg:pb-16">
        {/* Mobile & Tablet Campaign Visual Stage (< lg): frames full models cleanly without horizontal clipping */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:hidden overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={`mob-${activeHero.id}`}
              src={activeHero.image}
              alt={activeHero.alt}
              initial={{ opacity: 0.25, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.8, ease: EASE_PREMIUM }}
              className="w-full h-full object-cover object-[86%_18%]"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/20 to-[#080D0A]/55" />
        </div>

        {/* Desktop Background Campaign Image (>= lg) with AnimatePresence & Parallax */}
        <div ref={heroBgRef} className="hidden lg:block absolute inset-0 -top-10 -bottom-10 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeHero.id}
              src={activeHero.image}
              alt={activeHero.alt}
              initial={{ opacity: 0.2, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.9, ease: EASE_PREMIUM }}
              className="w-full h-full object-cover object-[80%_20%]"
            />
          </AnimatePresence>

          {/* Deep green & obsidian editorial vignette gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080D0A] via-[#080D0A]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-transparent to-[#080D0A]/60" />
        </div>

        {/* Faint vertical MADRO outline watermark on far right edge */}
        <div
          aria-hidden="true"
          className="hidden xl:flex pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 select-none"
        >
          <span
            className="font-display font-black italic text-[145px] tracking-[0.12em] uppercase text-transparent leading-none"
            style={{
              writingMode: 'vertical-rl',
              WebkitTextStroke: '1px rgba(242, 238, 228, 0.12)',
            }}
          >
            MADRO
          </span>
        </div>

        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 -mt-10 sm:-mt-14 lg:mt-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2.5 mb-4"
            >
              <span className="w-7 h-[1.5px] bg-[#D6A63B]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] text-[#D6A63B] uppercase">
                {activeHero.eyebrow}
              </span>
            </motion.div>

            {/* Hero Headline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHero.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
              >
                <h1 className="font-display font-black italic uppercase leading-[0.88] tracking-[-0.01em] text-[56px] sm:text-[78px] lg:text-[96px]">
                  <span className="block text-[#FFFFFF] drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
                    {activeHero.headlineTop}
                  </span>
                  <span className="block text-gold-gradient drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
                    {activeHero.headlineGold}
                  </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#F2EEE4]/85 max-w-md font-normal leading-relaxed">
                  {activeHero.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_PREMIUM }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/shop"
                className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D6A63B] to-[#F1CC70] hover:from-[#F1CC70] hover:to-[#D6A63B] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center gap-2.5 shadow-[0_10px_30px_rgba(214,166,59,0.28)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/our-story"
                className="group px-6 py-3.5 rounded-full border border-[#F2EEE4]/30 hover:border-[#D6A63B] bg-[#080D0A]/50 backdrop-blur-sm text-[#F2EEE4] hover:text-[#F1CC70] text-xs font-bold tracking-[0.16em] uppercase inline-flex items-center gap-2.5 transition-all duration-300"
              >
                <span>DISCOVER MADRO</span>
                <span className="w-5 h-5 rounded-full border border-[#D6A63B]/60 flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5 text-[#D6A63B]" />
                </span>
              </Link>
            </motion.div>

            {/* Campaign Indicators (01 / 03) */}
            <div className="mt-8 lg:mt-14 flex items-center gap-5">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold tracking-widest text-[#F2EEE4]">
                  {activeHero.id}{' '}
                  <span className="text-[#A6AAA5]/60 font-normal">/ 0{HERO_CAMPAIGNS.length}</span>
                </span>
                <div className="w-24 sm:w-32 h-[2px] bg-white/15 rounded-full overflow-hidden">
                  <motion.div
                    key={slideIdx}
                    initial={{ width: '0%' }}
                    animate={{ width: `${((slideIdx + 1) / HERO_CAMPAIGNS.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                    className="h-full bg-[#D6A63B]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous campaign slide"
                  className="w-8 h-8 rounded-full border border-white/20 hover:border-[#D6A63B] bg-[#080D0A]/60 flex items-center justify-center text-[#F2EEE4] hover:text-[#F1CC70] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next campaign slide"
                  className="w-8 h-8 rounded-full border border-white/20 hover:border-[#D6A63B] bg-[#080D0A]/60 flex items-center justify-center text-[#F2EEE4] hover:text-[#F1CC70] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SHOP BY COLLECTION */}
      <section className="relative py-16 sm:py-20 bg-[#080D0A]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="gsap-reveal flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
                SHOP BY
              </p>
              <h2 className="font-display font-black italic text-3xl sm:text-4xl lg:text-[42px] tracking-wide text-white uppercase leading-none">
                COLLECTION
              </h2>
            </div>

            <Link
              to="/collections"
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#F2EEE4]/80 hover:text-[#F1CC70] transition-colors"
            >
              <span>Explore All</span>
              <ArrowRight className="w-4 h-4 text-[#D6A63B] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4"
          >
            {COLLECTIONS.map((col, idx) => (
              <motion.div
                key={col.id}
                variants={fadeUpItem}
                className={idx === 4 ? 'col-span-2 sm:col-span-1' : ''}
              >
                <Link
                  to={`/collections/${col.slug}`}
                  className="group relative block rounded-xl overflow-hidden bg-[#101812] border border-white/10 hover:border-[#D6A63B]/65 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_14px_30px_rgba(0,0,0,0.4)]"
                >
                  <div className="aspect-[3/3.9] overflow-hidden">
                    <img
                      src={col.image}
                      alt={col.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm sm:text-base tracking-[0.1em] text-white group-hover:text-[#F1CC70] transition-colors uppercase">
                      {col.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D6A63B] shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PRODUCTS */}
      <section className="relative py-14 sm:py-20 bg-[#080D0A] overflow-hidden">
        {/* Subtle atmospheric mountain silhouette matching reference */}
        <MountainSilhouette className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-64 opacity-70" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar Intro */}
            <div className="gsap-reveal lg:col-span-3 lg:sticky lg:top-28 space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
                  FEATURED
                </p>
                <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.95]">
                  PRODUCTS
                </h2>
              </div>
              <p className="text-sm text-[#A6AAA5] leading-relaxed max-w-xs">
                Premium streetwear.
                <br />
                Made for you.
              </p>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#D6A63B]/55 hover:border-[#F1CC70] bg-[#101812]/85 hover:bg-[#D6A63B] text-xs font-bold tracking-[0.16em] text-[#F2EEE4] hover:text-[#080D0A] uppercase transition-all duration-300"
              >
                <span>SHOP ALL</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6A63B] group-hover:text-current transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right 4-Product Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4"
            >
              {featuredProducts.map((product) => (
                <motion.div key={product.id} variants={fadeUpItem}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE MADRO IDENTITY */}
      <section className="relative py-20 sm:py-28 bg-[#061B12] border-y border-[#D6A63B]/15 overflow-hidden">
        {/* Background Mountain Back-View Model */}
        <div ref={brandSectionRef} className="absolute inset-0 pointer-events-none">
          <img
            src={BRAND_IMAGES.identityMountainBack}
            alt="Back view of model wearing MADRO apparel against misty alpine mountain peaks"
            loading="lazy"
            className="w-full h-full object-cover object-[76%_25%] lg:object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080D0A] via-[#080D0A]/80 to-[#080D0A]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-transparent to-[#080D0A]/75" />
        </div>

        {/* Subtle Geometric Gold Mountain Wireframe Overlay on Right */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 220"
          fill="none"
          className="hidden md:block pointer-events-none absolute right-0 top-12 w-[360px] lg:w-[440px] opacity-35"
        >
          <path
            d="M40 200 L170 42 L255 150 L315 80 L415 200"
            stroke="#D6A63B"
            strokeWidth="1.5"
          />
          <path d="M90 200 L170 95 L235 178" stroke="#F1CC70" strokeWidth="0.9" strokeOpacity="0.6" />
        </svg>

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="gsap-reveal max-w-xl space-y-5">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#F2EEE4]/85 uppercase italic">
              THE MADRO IDENTITY
            </p>
            <h2 className="font-display font-black italic uppercase leading-[0.88] text-5xl sm:text-6xl lg:text-7xl">
              <span className="block text-white">NOT MADE</span>
              <span className="block text-gold-gradient">TO BLEND IN.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F2EEE4]/85 max-w-md leading-relaxed">
              Fashion is more than what you wear.
              <br />
              It&apos;s how you express who you are.
            </p>
            <div className="pt-2">
              <Link
                to="/our-story"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D6A63B] to-[#F1CC70] hover:from-[#F1CC70] hover:to-[#D6A63B] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase shadow-[0_10px_28px_rgba(214,166,59,0.28)] transition-all duration-300"
              >
                <span>KNOW MORE</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MADRO LOOKBOOK */}
      <section className="relative py-16 sm:py-22 bg-[#080D0A] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro */}
            <div className="gsap-reveal lg:col-span-3 space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
                  MADRO
                </p>
                <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.95]">
                  LOOKBOOK
                </h2>
              </div>
              <p className="text-sm text-[#A6AAA5]">Real people. Real style.</p>
              <Link
                to="/lookbook"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#D6A63B]/55 hover:border-[#F1CC70] bg-[#101812] hover:bg-[#D6A63B] text-xs font-bold tracking-[0.16em] text-[#F2EEE4] hover:text-[#080D0A] uppercase transition-all duration-300"
              >
                <span>EXPLORE GALLERY</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6A63B] group-hover:text-current transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right Asymmetrical / Angled Editorial Frames */}
            <div
              ref={lookbookTrackRef}
              className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:px-2"
            >
              {LOOKBOOK_HIGHLIGHTS.slice(0, 4).map((frame, i) => (
                <Link
                  key={frame.id}
                  to="/lookbook"
                  className={`group relative rounded-xl overflow-hidden border border-[#D6A63B]/25 hover:border-[#F1CC70] bg-[#101812] transition-all duration-500 shadow-[0_14px_32px_rgba(0,0,0,0.45)] ${
                    i % 2 === 1 ? 'md:translate-y-2' : ''
                  } lg:lookbook-skew`}
                >
                  <div className="aspect-[3/3.8] overflow-hidden">
                    <img
                      src={frame.image}
                      alt={frame.title}
                      loading="lazy"
                      className="w-full h-full object-cover lg:lookbook-unskew transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[9px] font-bold tracking-[0.2em] text-[#D6A63B] uppercase block">
                      {frame.tag}
                    </span>
                    <span className="text-xs font-semibold text-white truncate block">
                      {frame.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FOLLOW US ON INSTAGRAM */}
      <section className="relative py-16 sm:py-22 bg-[#080D0A] border-t border-white/5">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Intro */}
            <div className="gsap-reveal lg:col-span-3 space-y-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
                  FOLLOW US ON
                </p>
                <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.95]">
                  INSTAGRAM
                </h2>
              </div>
              <p className="text-sm font-medium text-[#F2EEE4]/85">{BRAND.instagramHandle}</p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#D6A63B]/55 hover:border-[#F1CC70] bg-[#101812] hover:bg-[#D6A63B] text-xs font-bold tracking-[0.16em] text-[#F2EEE4] hover:text-[#080D0A] uppercase transition-all duration-300"
              >
                <span>VISIT PROFILE</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D6A63B] group-hover:text-current transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right 5-Tile Gallery (4 generated editorial shots + 5th IG CTA tile) */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4"
            >
              {INSTAGRAM_GALLERY.map((item) => (
                <motion.a
                  key={item.id}
                  variants={fadeUpItem}
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-[#D6A63B]/70 bg-[#101812] transition-all duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-[#080D0A]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-center">
                    <Instagram className="w-5 h-5 text-[#F1CC70] mb-1.5" />
                    <span className="text-[10px] text-[#F2EEE4] leading-snug line-clamp-3">
                      {item.caption}
                    </span>
                  </div>
                </motion.a>
              ))}

              {/* 5th Tile: Instagram Profile Tile matching reference */}
              <motion.a
                variants={fadeUpItem}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit @the.madro on Instagram"
                className="col-span-2 sm:col-span-1 group aspect-square rounded-xl border border-[#D6A63B]/30 hover:border-[#F1CC70] bg-gradient-to-br from-[#0D2118] to-[#080D0A] flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
              >
                <div className="w-12 h-12 rounded-2xl border border-[#D6A63B]/45 bg-[#101812] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Instagram className="w-6 h-6 text-[#D6A63B] group-hover:text-[#F1CC70]" />
                </div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#F1CC70] uppercase">
                  {BRAND.instagramHandle}
                </span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
