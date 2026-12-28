import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND, formatPrice } from '../data/catalog';
import { drawerRightVariants, modalBackdropVariants } from '../animations/variants';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  const freeShippingThreshold = 1999;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  const buildWhatsAppOrderUrl = () => {
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size}, ${item.color}) x${item.quantity} — ${formatPrice(
          item.price * item.quantity
        )}`
    );
    const text = `Hi MADRO Team! I'd like to place an order inquiry:%0A%0A${lines.join(
      '%0A'
    )}%0A%0ASubtotal: ${formatPrice(cartSubtotal)}`;
    return `${BRAND.whatsappUrl}?text=${text}`;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            variants={drawerRightVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#080D0A] border-l border-[#D6A63B]/25 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#D6A63B]" />
                  <h2 className="font-display text-2xl font-bold tracking-wider uppercase text-white">
                    YOUR BAG ({cartCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close bag"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#A6AAA5] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress */}
              <div className="mt-4">
                <p className="text-xs text-[#A6AAA5] mb-2">
                  {remaining === 0
                    ? 'You unlocked complimentary express shipping across India.'
                    : `Add ${formatPrice(remaining)} more for complimentary express shipping.`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#123B2B] via-[#D6A63B] to-[#F1CC70] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#101812] border border-[#D6A63B]/25 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#D6A63B]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                    YOUR BAG IS EMPTY
                  </h3>
                  <p className="text-sm text-[#A6AAA5] mt-1 max-w-xs">
                    Explore Drop 04 oversized tees, graphic capsules, and heavyweight hoodies.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 px-6 py-3 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-bold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  >
                    EXPLORE SHOP →
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}-${item.color}`}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex gap-4 p-3 rounded-xl bg-[#101812] border border-white/10"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="w-20 h-24 rounded-lg overflow-hidden bg-[#080D0A] shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-semibold text-sm text-white hover:text-[#F1CC70] truncate"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id, item.size, item.color)}
                              aria-label="Remove item"
                              className="text-[#A6AAA5] hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#A6AAA5] mt-0.5">
                            Size: <span className="text-[#F2EEE4]">{item.size}</span> · {item.color}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#080D0A]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.size, item.color, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#A6AAA5] hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-white">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, item.size, item.color, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#A6AAA5] hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#F1CC70]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 sm:p-6 border-t border-white/10 bg-[#0B110D] space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#A6AAA5]">Subtotal</span>
                  <span className="text-lg font-bold text-white">{formatPrice(cartSubtotal)}</span>
                </div>
                <p className="text-[11px] text-[#A6AAA5]">
                  Taxes & shipping calculated at checkout. Online payment gateway requires backend activation — or complete your order inquiry directly with MADRO Concierge on WhatsApp.
                </p>
                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/cart');
                    }}
                    className="w-full py-3.5 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>VIEW BAG & CHECKOUT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={buildWhatsAppOrderUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-full border border-[#D6A63B]/45 hover:border-[#D6A63B] bg-[#101812] text-[#F1CC70] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>ORDER CONCIERGE ON WHATSAPP</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
