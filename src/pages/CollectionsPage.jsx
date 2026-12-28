import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { fadeUpItem, staggerContainer } from '../animations/variants';

export function CollectionsPage() {
  const { slug } = useParams();
  const [sortBy, setSortBy] = useState('featured');

  const activeCollection = slug ? COLLECTIONS.find((c) => c.slug === slug) : null;

  const collectionProducts = useMemo(() => {
    const base = activeCollection
      ? PRODUCTS.filter(
          (p) =>
            p.category === activeCollection.slug ||
            p.collections.includes(activeCollection.slug)
        )
      : PRODUCTS;
    const copy = [...base];
    if (sortBy === 'price-asc') copy.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') copy.sort((a, b) => b.price - a.price);
    return copy;
  }, [activeCollection, sortBy]);

  if (!activeCollection) {
    return (
      <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
              CURATED CAPSULES
            </p>
            <h1 className="font-display font-black italic text-5xl sm:text-6xl text-white uppercase leading-[0.92]">
              MADRO COLLECTIONS
            </h1>
            <p className="text-sm sm:text-base text-[#A6AAA5] mt-3 leading-relaxed">
              Every MADRO capsule is engineered in small batches with heavyweight combed cotton, custom ink formulas, and architectural drop-shoulder proportions.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {COLLECTIONS.map((col, idx) => (
              <motion.div
                key={col.id}
                variants={fadeUpItem}
                className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  to={`/collections/${col.slug}`}
                  className="group relative block rounded-2xl overflow-hidden border border-white/10 hover:border-[#D6A63B]/65 bg-[#101812] h-full min-h-[340px]"
                >
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full max-h-[430px] object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/45 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col gap-2">
                    <span className="text-[11px] font-bold tracking-[0.22em] text-[#D6A63B] uppercase">
                      {col.tagline}
                    </span>
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display font-black italic text-3xl sm:text-4xl text-white group-hover:text-[#F1CC70] uppercase transition-colors">
                        {col.name}
                      </h2>
                      <span className="w-10 h-10 rounded-full border border-[#D6A63B]/45 bg-[#080D0A]/70 flex items-center justify-center text-[#F1CC70] group-hover:bg-[#D6A63B] group-hover:text-[#080D0A] transition-colors shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A6AAA5] max-w-lg line-clamp-2">
                      {col.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#080D0A] min-h-screen pb-24">
      {/* Dedicated Collection Banner */}
      <section className="relative pt-32 pb-16 sm:pb-20 overflow-hidden border-b border-white/10">
        <img
          src={activeCollection.bannerImage || activeCollection.image}
          alt={activeCollection.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D0A] via-[#080D0A]/85 to-[#080D0A]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-transparent to-[#080D0A]/70" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6AAA5] mb-4">
            <Link to="/collections" className="hover:text-[#F1CC70]">
              Collections
            </Link>
            <span>/</span>
            <span className="text-[#F1CC70]">{activeCollection.name}</span>
          </div>
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
            {activeCollection.tagline}
          </p>
          <h1 className="font-display font-black italic text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-[0.9]">
            {activeCollection.name}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F2EEE4]/80 max-w-xl leading-relaxed">
            {activeCollection.description}
          </p>
        </div>
      </section>

      {/* Collection Switcher & Sorting */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                to={`/collections/${col.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                  col.slug === activeCollection.slug
                    ? 'bg-[#D6A63B] text-[#080D0A]'
                    : 'bg-[#101812] border border-white/10 text-[#F2EEE4] hover:border-[#D6A63B]/50'
                }`}
              >
                {col.name}
              </Link>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort collection products"
            className="bg-[#101812] border border-white/15 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F2EEE4] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
