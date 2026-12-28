import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND, formatPrice } from '../data/catalog';

export function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const shippingCost = cartSubtotal >= 1999 || cartSubtotal === 0 ? 0 : 149;
  const total = cartSubtotal + shippingCost;

  const whatsappOrderUrl = () => {
    const items = cart
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.size}, ${i.color}) x${i.quantity} — ${formatPrice(
            i.price * i.quantity
          )}`
      )
      .join('\n');
    const msg = `Hi MADRO Concierge, I'd like to confirm availability & place this order:\n\n${items}\n\nSubtotal: ${formatPrice(
      cartSubtotal
    )}\nEstimated Total: ${formatPrice(total)}`;
    return `${BRAND.whatsappUrl}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between border-b border-white/10 pb-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
              YOUR SELECTION
            </p>
            <h1 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase">
              SHOPPING BAG
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-[#A6AAA5] hover:text-red-400 underline cursor-pointer"
            >
              Clear Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center rounded-2xl bg-[#101812] border border-white/10 space-y-4">
            <ShoppingBag className="w-10 h-10 text-[#D6A63B] mx-auto" />
            <h2 className="font-display text-3xl font-bold text-white uppercase">
              YOUR SHOPPING BAG IS EMPTY
            </h2>
            <p className="text-sm text-[#A6AAA5] max-w-md mx-auto">
              Add heavyweight graphic tees, oversized drops, or French terry hoodies from our collection.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase"
            >
              <span>CONTINUE SHOPPING</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-[#101812] border border-white/10"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-full sm:w-28 h-48 sm:h-32 rounded-xl overflow-hidden bg-[#080D0A] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          className="font-display text-2xl font-bold text-white hover:text-[#F1CC70] uppercase"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#A6AAA5] mt-1">
                          Size: <span className="text-white font-semibold">{item.size}</span> · Colour:{' '}
                          <span className="text-white font-semibold">{item.color}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.size, item.color)}
                        aria-label="Remove item"
                        className="p-2 rounded-full hover:bg-white/5 text-[#A6AAA5] hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-white/15 bg-[#080D0A]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.size, item.color, -1)}
                          className="px-3 py-2 text-[#A6AAA5] hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.size, item.color, 1)}
                          className="px-3 py-2 text-[#A6AAA5] hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-lg font-bold text-[#F1CC70]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#101812] border border-[#D6A63B]/25 space-y-5 sticky top-28">
                <h2 className="font-display text-2xl font-bold text-white uppercase">
                  ORDER SUMMARY
                </h2>
                <div className="space-y-3 text-sm border-b border-white/10 pb-4">
                  <div className="flex justify-between text-[#A6AAA5]">
                    <span>Subtotal</span>
                    <span className="text-white font-semibold">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#A6AAA5]">
                    <span>Express Shipping</span>
                    <span className="text-white font-semibold">
                      {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-white uppercase tracking-wider">
                    Estimated Total
                  </span>
                  <span className="text-2xl font-bold text-[#F1CC70]">{formatPrice(total)}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#080D0A] border border-[#D6A63B]/25 text-xs text-[#A6AAA5] leading-relaxed">
                  Online payment checkout is ready for backend payment gateway connection. Send your bag directly to MADRO WhatsApp Concierge for instant order confirmation.
                </div>

                <a
                  href={whatsappOrderUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D6A63B] to-[#F1CC70] hover:from-[#F1CC70] hover:to-[#D6A63B] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>COMPLETE VIA WHATSAPP</span>
                </a>

                <Link
                  to="/shop"
                  className="block text-center text-xs font-semibold tracking-wider uppercase text-[#A6AAA5] hover:text-[#F1CC70]"
                >
                  Continue Shopping →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
