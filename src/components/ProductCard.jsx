import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || 'M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const colorName = product.colors?.[selectedColorIdx]?.name || 'Obsidian Black';
    addToCart(product, { size: selectedSize, color: colorName, quantity: 1, openDrawer: true });
  };

  return (
    <motion.article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-[#101812] border border-white/10 hover:border-[#D6A63B]/60 p-3.5 flex flex-col justify-between transition-colors duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
    >
      {/* Top Image Container */}
      <div className="relative rounded-xl overflow-hidden bg-[#0B100D] aspect-[4/4.3]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={product.fullName}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-500 ${
              hovered && secondaryImage !== primaryImage
                ? 'opacity-0 scale-105'
                : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.fullName} alternate view`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Wishlist Icon */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-200 cursor-pointer ${
            wishlisted
              ? 'bg-[#D6A63B] border-[#F1CC70] text-[#080D0A]'
              : 'bg-[#080D0A]/65 border-white/15 text-white/85 hover:border-[#D6A63B] hover:text-[#F1CC70]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#080D0A]/80 backdrop-blur-sm border border-[#D6A63B]/30 text-[9px] font-bold tracking-[0.16em] text-[#F1CC70] uppercase">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info & Controls */}
      <div className="pt-3.5 flex flex-col gap-2.5">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="block font-semibold text-sm sm:text-[15px] text-white group-hover:text-[#F1CC70] transition-colors truncate"
          >
            {product.name}
          </Link>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-sm font-bold text-[#F2EEE4]">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-[#A6AAA5]/70 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Colour Swatches */}
        <div className="flex items-center gap-2">
          {product.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setSelectedColorIdx(idx)}
              title={color.name}
              aria-label={`Select color ${color.name}`}
              className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                selectedColorIdx === idx
                  ? 'border-[#F1CC70] scale-115 ring-1 ring-[#D6A63B]/50'
                  : 'border-white/25 hover:scale-110'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>

        {/* Size Options */}
        <div className="flex items-center gap-2 text-[11px] font-medium">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                selectedSize === size
                  ? 'text-[#F1CC70] bg-[#D6A63B]/15 font-bold'
                  : 'text-[#A6AAA5] hover:text-white'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* ADD TO CART Button */}
        <button
          type="button"
          onClick={handleAdd}
          className="mt-1 w-full py-2.5 px-3 rounded-lg border border-[#D6A63B]/45 bg-[#080D0A]/80 hover:bg-[#D6A63B] text-[#F2EEE4] hover:text-[#080D0A] text-[11px] font-bold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5 text-[#D6A63B] group-hover:text-current transition-colors" />
          <span>ADD TO CART</span>
        </button>
      </div>
    </motion.article>
  );
}
