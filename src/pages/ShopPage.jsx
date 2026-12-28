import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { fadeUpItem, staggerContainer } from '../animations/variants';

const SIZES = ['ALL', 'S', 'M', 'L', 'XL'];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialFilter = searchParams.get('filter') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState('ALL');
  const [selectedColor, setSelectedColor] = useState('ALL');
  const [onlyNew, setOnlyNew] = useState(initialFilter === 'new');
  const [onlyFeatured, setOnlyFeatured] = useState(initialFilter === 'featured');
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');

  const availableColors = useMemo(() => {
    const map = new Map();
    PRODUCTS.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter(
        (p) => p.category === selectedCategory || p.collections.includes(selectedCategory)
      );
    }

    if (onlyNew) list = list.filter((p) => p.isNew);
    if (onlyFeatured) list = list.filter((p) => p.featured);

    if (selectedSize !== 'ALL') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (selectedColor !== 'ALL') {
      list = list.filter((p) => p.colors.some((c) => c.name === selectedColor));
    }

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.fullName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [selectedCategory, selectedSize, selectedColor, onlyNew, onlyFeatured, sortBy, query]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('ALL');
    setSelectedColor('ALL');
    setOnlyNew(false);
    setOnlyFeatured(false);
    setQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
              MADRO ARCHIVE & DROP 04
            </p>
            <h1 className="font-display font-black italic text-4xl sm:text-5xl lg:text-6xl text-white uppercase leading-none">
              SHOP ALL STREETWEAR
            </h1>
          </div>

          {/* Inline Search + Sort */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#D6A63B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by piece..."
                className="w-full bg-[#101812] border border-white/15 focus:border-[#D6A63B] rounded-full pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A6AAA5]/60 focus:outline-none"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="bg-[#101812] border border-white/15 focus:border-[#D6A63B] rounded-full px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F2EEE4] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills & Filter Controls */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#D6A63B] text-[#080D0A]'
                  : 'bg-[#101812] border border-white/10 text-[#F2EEE4] hover:border-[#D6A63B]/50'
              }`}
            >
              ALL PIECES ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedCategory(col.slug)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                  selectedCategory === col.slug
                    ? 'bg-[#D6A63B] text-[#080D0A]'
                    : 'bg-[#101812] border border-white/10 text-[#F2EEE4] hover:border-[#D6A63B]/50'
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#101812] border border-white/10">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2 text-xs text-[#A6AAA5]">
                <SlidersHorizontal className="w-4 h-4 text-[#D6A63B]" />
                <span className="uppercase tracking-wider font-semibold">Size:</span>
                <div className="flex gap-1">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#D6A63B] text-[#080D0A]'
                          : 'bg-[#080D0A] text-[#A6AAA5] hover:text-white'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color filter */}
              <div className="flex items-center gap-2 text-xs text-[#A6AAA5]">
                <span className="uppercase tracking-wider font-semibold">Colour:</span>
                <button
                  type="button"
                  onClick={() => setSelectedColor('ALL')}
                  className={`px-2.5 py-1 rounded text-xs cursor-pointer ${
                    selectedColor === 'ALL'
                      ? 'bg-[#D6A63B] text-[#080D0A] font-bold'
                      : 'bg-[#080D0A] text-[#A6AAA5]'
                  }`}
                >
                  All
                </button>
                <div className="flex items-center gap-1.5">
                  {availableColors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      onClick={() => setSelectedColor(selectedColor === c.name ? 'ALL' : c.name)}
                      className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                        selectedColor === c.name
                          ? 'border-[#F1CC70] scale-115 ring-2 ring-[#D6A63B]/40'
                          : 'border-white/25'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Quick toggles */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyNew((v) => !v)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    onlyNew
                      ? 'border-[#D6A63B] bg-[#D6A63B]/15 text-[#F1CC70]'
                      : 'border-white/15 text-[#A6AAA5] hover:text-white'
                  }`}
                >
                  New Arrivals
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyFeatured((v) => !v)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    onlyFeatured
                      ? 'border-[#D6A63B] bg-[#D6A63B]/15 text-[#F1CC70]'
                      : 'border-white/15 text-[#A6AAA5] hover:text-white'
                  }`}
                >
                  Featured Only
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#A6AAA5]">
              <span>
                Showing <strong className="text-white">{filteredProducts.length}</strong> pieces
              </span>
              {(selectedCategory !== 'all' ||
                selectedSize !== 'ALL' ||
                selectedColor !== 'ALL' ||
                onlyNew ||
                onlyFeatured ||
                query) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[#F1CC70] hover:underline cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#101812] border border-white/10">
            <h2 className="font-display text-3xl font-bold text-white uppercase">
              NO MATCHING PIECES FOUND
            </h2>
            <p className="text-sm text-[#A6AAA5] mt-2">
              Try clearing one of your active size, colour, or search filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-3 rounded-full bg-[#D6A63B] text-[#080D0A] text-xs font-bold tracking-[0.16em] uppercase cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {filteredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeUpItem}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
