import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
            DISCOVER MADRO
          </p>
          <h1 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase mb-5">
            SEARCH CATALOGUE
          </h1>
          <form onSubmit={handleSubmit} className="relative">
            <Search className="w-5 h-5 text-[#D6A63B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tees, hoodies, prints..."
              className="w-full bg-[#101812] border border-white/15 focus:border-[#D6A63B] rounded-full pl-12 pr-6 py-3.5 text-sm text-white placeholder-[#A6AAA5]/70 focus:outline-none"
            />
          </form>
        </div>

        <p className="text-xs text-[#A6AAA5] mb-6">
          Showing <strong className="text-white">{results.length}</strong> results
          {query.trim() ? ` for "${query.trim()}"` : ''}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
