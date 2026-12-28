import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { MadroLogo, MountainSilhouette } from './MadroLogo';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useStore();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    showToast('Welcome to MADRO Drops. You are on the list.');
    setEmail('');
  };

  return (
    <footer className="relative bg-[#070B08] border-t border-[#D6A63B]/15 pt-16 pb-8 overflow-hidden">
      {/* Subtle mountain artwork background detail */}
      <MountainSilhouette className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-44 opacity-55" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <MadroLogo size="md" showTagline />
            </Link>
            <p className="text-sm text-[#A6AAA5] max-w-xs leading-relaxed">
              Wear the difference. Heavyweight luxury streetwear sculpted with architectural precision and alpine attitude.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="MADRO Instagram"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#101812] flex items-center justify-center text-[#F2EEE4] hover:border-[#D6A63B] hover:text-[#F1CC70] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="MADRO WhatsApp"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#101812] flex items-center justify-center text-[#F2EEE4] hover:border-[#D6A63B] hover:text-[#F1CC70] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <Link
                to="/lookbook"
                aria-label="MADRO Campaigns"
                className="w-9 h-9 rounded-full border border-white/15 bg-[#101812] flex items-center justify-center text-[#F2EEE4] hover:border-[#D6A63B] hover:text-[#F1CC70] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold tracking-[0.18em] text-[#F2EEE4] uppercase">
              SHOP
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A6AAA5]">
              <li>
                <Link to="/collections/new-arrivals" className="hover:text-[#F1CC70] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=featured" className="hover:text-[#F1CC70] transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#F1CC70] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:text-[#F1CC70] transition-colors">
                  Lookbook
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold tracking-[0.18em] text-[#F2EEE4] uppercase">
              CUSTOMER SUPPORT
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A6AAA5]">
              <li>
                <Link to="/contact" className="hover:text-[#F1CC70] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/policies/shipping" className="hover:text-[#F1CC70] transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link to="/policies/returns" className="hover:text-[#F1CC70] transition-colors">
                  Returns & Exchange
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F1CC70] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold tracking-[0.18em] text-[#F2EEE4] uppercase">
              POLICIES
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A6AAA5]">
              <li>
                <Link to="/policies/privacy" className="hover:text-[#F1CC70] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-[#F1CC70] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/policies/returns" className="hover:text-[#F1CC70] transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated Newsletter */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-sm font-bold tracking-[0.18em] text-[#F2EEE4] uppercase">
              STAY UPDATED
            </h4>
            <p className="text-xs text-[#A6AAA5] leading-relaxed">
              Get the latest drops and offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-stretch">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for MADRO drops"
                className="w-full min-w-0 bg-[#101812] border border-white/15 focus:border-[#D6A63B] rounded-l-md px-3 py-2.5 text-xs text-white placeholder-[#A6AAA5]/60 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="px-3.5 bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] rounded-r-md flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A6AAA5]">
          <p>© 2026 MADRO. All rights reserved.</p>
          <p className="tracking-[0.18em] uppercase text-[#D6A63B]/85 font-medium">
            Dare to be Different.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Quick Connect */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with MADRO on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#1DB954] hover:bg-[#25D366] text-white shadow-[0_8px_24px_rgba(29,185,84,0.38)] flex items-center justify-center transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </a>
    </footer>
  );
}
