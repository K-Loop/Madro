import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, PRODUCTS, formatPrice } from '../data/catalog';
import { EASE_PREMIUM, modalBackdropVariants } from '../animations/variants';

const TRENDING_TERMS = ['Vertical Bars', 'Hoodie', 'Cream', 'Nature', 'Ride or Die', 'Oversized'];

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 z-[75] bg-[#080D0A]/88 backdrop-blur-xl flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl bg-[#101812] border border-[#D6A63B]/25 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 px-5 py-4 border-b border-white/10"
            >
              <Search className="w-5 h-5 text-[#D6A63B] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees, hoodies, oversized drops..."
                className="w-full bg-transparent text-base sm:text-lg text-white placeholder-[#A6AAA5]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-2 rounded-full hover:bg-white/10 text-[#A6AAA5] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            <div className="p-5 sm:p-6 max-h-[70vh] overflow-y-auto space-y-6">
              {/* Trending */}
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#D6A63B] font-semibold mb-2.5">
                  TRENDING SEARCHES
                </p>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3.5 py-1.5 rounded-full bg-[#080D0A] border border-white/12 hover:border-[#D6A63B] text-xs text-[#F2EEE4] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Matches */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#A6AAA5] font-semibold">
                    {query.trim() ? `RESULTS (${results.length})` : 'FEATURED PIECES'}
                  </p>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-xs font-semibold text-[#F1CC70] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    View Full Results <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {results.length === 0 ? (
                  <p className="text-sm text-[#A6AAA5] py-6 text-center">
                    No pieces matched "{query}". Try searching "Hoodie", "Bars", or "Cream".
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {results.slice(0, 6).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3.5 p-2.5 rounded-xl bg-[#080D0A] border border-white/8 hover:border-[#D6A63B]/50 transition-colors group"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-18 object-cover rounded-lg shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white group-hover:text-[#F1CC70] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#A6AAA5] truncate">{product.fit}</p>
                          <p className="text-xs font-bold text-[#D6A63B] mt-1">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Collections */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#A6AAA5] font-semibold mb-2.5">
                  COLLECTIONS
                </p>
                <div className="flex flex-wrap gap-2">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.id}
                      to={`/collections/${col.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="px-3 py-1.5 rounded-lg bg-[#080D0A] border border-white/10 hover:border-[#D6A63B]/50 text-xs text-[#F2EEE4]"
                    >
                      {col.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
