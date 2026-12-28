import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-b border-white/10 pb-6 mb-8">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
            SAVED DROPS
          </p>
          <h1 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase">
            YOUR WISHLIST ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#101812] border border-white/10 space-y-4">
            <Heart className="w-10 h-10 text-[#D6A63B] mx-auto" />
            <h2 className="font-display text-3xl font-bold text-white uppercase">
              NO SAVED PIECES YET
            </h2>
            <p className="text-sm text-[#A6AAA5] max-w-md mx-auto">
              Tap the heart icon on any MADRO garment to save it for your next fit.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase"
            >
              <span>EXPLORE SHOP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
