import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { BRAND, PRODUCTS, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { EASE_PREMIUM, modalBackdropVariants } from '../animations/variants';

const SIZE_GUIDE_ROWS = [
  { size: 'S', chest: '42"', length: '28"', shoulder: '20.5"' },
  { size: 'M', chest: '44"', length: '29"', shoulder: '21.5"' },
  { size: 'L', chest: '46"', length: '30"', shoulder: '22.5"' },
  { size: 'XL', chest: '48"', length: '31"', shoulder: '23.5"' },
];

export function ProductDetailsPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || 'M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes[1] || 'M');
    setQuantity(1);
  }, [slug, product]);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const wishlisted = isInWishlist(product.id);
  const selectedColor = product.colors[selectedColorIdx]?.name || product.colors[0].name;

  const handleAdd = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
      openDrawer: true,
    });
  };

  return (
    <div className="pt-26 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-[#A6AAA5]">
          <Link to="/shop" className="inline-flex items-center gap-1.5 hover:text-[#F1CC70]">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
          </Link>
          <span>/</span>
          <span className="text-[#F2EEE4]">{product.fullName}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-22 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-20 h-24 sm:w-full sm:h-28 rounded-xl overflow-hidden border transition-all cursor-pointer shrink-0 ${
                    activeImageIdx === idx
                      ? 'border-[#D6A63B] ring-2 ring-[#D6A63B]/35'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.fullName} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 rounded-2xl overflow-hidden bg-[#101812] border border-white/10 aspect-[4/4.6] relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.images[activeImageIdx]}
                  src={product.images[activeImageIdx]}
                  alt={product.fullName}
                  initial={{ opacity: 0.3, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.3 }}
                  transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#080D0A]/80 border border-[#D6A63B]/40 text-[10px] font-bold tracking-[0.2em] text-[#F1CC70] uppercase">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D6A63B] uppercase mb-1.5">
                {product.fit}
              </p>
              <h1 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.95]">
                {product.fullName}
              </h1>
              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-2xl font-bold text-[#F1CC70]">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#A6AAA5] line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
                <span className="text-xs text-[#A6AAA5]">Incl. of all taxes</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#F2EEE4]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="space-y-2.5 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-widest text-[#A6AAA5] font-semibold">
                  Colour
                </span>
                <span className="text-[#F2EEE4] font-medium">{selectedColor}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={c.name}
                    className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer ${
                      selectedColorIdx === idx
                        ? 'border-[#F1CC70] scale-110 ring-2 ring-[#D6A63B]/40'
                        : 'border-white/25'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-widest text-[#A6AAA5] font-semibold">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#D6A63B] hover:text-[#F1CC70] font-semibold cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#D6A63B] border-[#F1CC70] text-[#080D0A]'
                        : 'bg-[#101812] border-white/15 text-[#F2EEE4] hover:border-[#D6A63B]/60'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-3 pt-2">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-[#101812] px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-[#A6AAA5] hover:text-white cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-white">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-[#A6AAA5] hover:text-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#D6A63B] to-[#F1CC70] hover:from-[#F1CC70] hover:to-[#D6A63B] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(214,166,59,0.28)] cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO BAG</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  wishlisted
                    ? 'bg-[#D6A63B] border-[#F1CC70] text-[#080D0A]'
                    : 'bg-[#101812] border-white/15 text-[#F2EEE4] hover:border-[#D6A63B]'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* WhatsApp Fit Question */}
            <a
              href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                `Hi MADRO! I have a question about ${product.fullName} (Size ${selectedSize}).`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-xl border border-white/12 hover:border-[#D6A63B]/50 bg-[#101812] text-xs font-semibold tracking-wider uppercase text-[#F2EEE4] hover:text-[#F1CC70] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D6A63B]" />
              <span>ASK STYLIST ON WHATSAPP</span>
            </a>

            {/* Garment Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs text-[#A6AAA5]">
              <div className="p-3.5 rounded-xl bg-[#101812] border border-white/8 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#D6A63B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Fabric & Craft</p>
                  <p className="mt-0.5">{product.fabric}</p>
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#101812] border border-white/8 flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#D6A63B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Express Dispatch</p>
                  <p className="mt-0.5">Ships within 48 hrs · 7-day easy exchange</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t border-white/10">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[11px] tracking-[0.26em] text-[#D6A63B] uppercase font-semibold">
                COMPLETE THE FIT
              </p>
              <h2 className="font-display font-black italic text-3xl sm:text-4xl text-white uppercase">
                YOU MAY ALSO LIKE
              </h2>
            </div>
            <Link to="/shop" className="text-xs font-semibold text-[#F1CC70] hover:underline uppercase tracking-widest">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-[#101812] border border-[#D6A63B]/35 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-[#D6A63B] uppercase font-bold">
                    BOXY OVERSIZED FIT
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white uppercase">
                    MADRO SIZE CHART (INCHES)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  className="p-2 rounded-full bg-white/5 text-[#A6AAA5] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[#D6A63B] uppercase tracking-wider">
                      <th className="py-2.5 px-3">Size</th>
                      <th className="py-2.5 px-3">Chest</th>
                      <th className="py-2.5 px-3">Length</th>
                      <th className="py-2.5 px-3">Drop Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#F2EEE4]">
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td className="py-3 px-3 font-bold">{row.size}</td>
                        <td className="py-3 px-3">{row.chest}</td>
                        <td className="py-3 px-3">{row.length}</td>
                        <td className="py-3 px-3">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-[#A6AAA5]">
                Our garments are pre-shrunk and tailored with a relaxed drop-shoulder box silhouette. Take your true size for the intended street drape.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
