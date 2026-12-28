import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Package, ShieldCheck, ShoppingBag, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/catalog';

export function AccountPage() {
  const { cartCount, wishlist, showToast } = useStore();
  const [name, setName] = useState('MADRO Member');
  const [email, setEmail] = useState('member@madro.in');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Profile preferences updated locally');
  };

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-b border-white/10 pb-6 mb-8">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-1">
            MEMBER HUB
          </p>
          <h1 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase">
            YOUR ACCOUNT
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-[#101812] border border-white/10 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#080D0A] border border-[#D6A63B]/45 flex items-center justify-center text-[#D6A63B]">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-white uppercase">{name}</h2>
                  <p className="text-xs text-[#A6AAA5]">{email}</p>
                </div>
              </div>
              <p className="text-xs text-[#A6AAA5] leading-relaxed">
                Guest session active. Wishlist and shopping bag preferences are saved securely in your browser.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  to="/wishlist"
                  className="p-3.5 rounded-xl bg-[#080D0A] border border-white/10 hover:border-[#D6A63B]/50 flex items-center gap-2.5 text-xs font-semibold text-white"
                >
                  <Heart className="w-4 h-4 text-[#D6A63B]" />
                  <span>{wishlist.length} Saved</span>
                </Link>
                <Link
                  to="/cart"
                  className="p-3.5 rounded-xl bg-[#080D0A] border border-white/10 hover:border-[#D6A63B]/50 flex items-center gap-2.5 text-xs font-semibold text-white"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D6A63B]" />
                  <span>{cartCount} In Bag</span>
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#101812] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-[#D6A63B] text-xs font-bold tracking-wider uppercase">
                <Package className="w-4 h-4" /> Order Tracking
              </div>
              <p className="text-xs text-[#A6AAA5] leading-relaxed">
                Placed an order via MADRO Concierge? Reach us directly on WhatsApp ({BRAND.whatsappDisplay}) with your order reference for live dispatch updates.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSave}
              className="p-6 sm:p-8 rounded-2xl bg-[#101812] border border-white/10 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-white uppercase">
                  PROFILE PREFERENCES
                </h2>
                <ShieldCheck className="w-5 h-5 text-[#D6A63B]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase transition-colors cursor-pointer"
              >
                SAVE PREFERENCES
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
