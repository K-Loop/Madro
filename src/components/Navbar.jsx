import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowRight,
} from 'lucide-react';
import { MadroLogo } from './MadroLogo';
import { COLLECTIONS, BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { dropdownMenuVariants, EASE_PREMIUM } from '../animations/variants';

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const megaRef = useRef(null);
  const hoverTimer = useRef(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const openMega = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setMegaOpen(true);
  };

  const closeMegaDelayed = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const navBg =
    scrolled || !isHome || megaOpen
      ? 'bg-[#080D0A]/92 backdrop-blur-md border-b border-[#D6A63B]/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
      : 'bg-gradient-to-b from-[#080D0A]/85 via-[#080D0A]/40 to-transparent border-b border-transparent';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-18 md:h-20 flex items-center justify-between gap-4">
          {/* Left: MADRO Logo */}
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="MADRO Home">
            <MadroLogo size="md" showTagline />
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.14em] uppercase">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-gold-underline py-1 transition-colors duration-300 ${
                  isActive ? 'active text-[#F1CC70]' : 'text-[#F2EEE4]/90 hover:text-[#F1CC70]'
                }`
              }
            >
              HOME
            </NavLink>

            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `nav-gold-underline py-1 transition-colors duration-300 ${
                  isActive ? 'active text-[#F1CC70]' : 'text-[#F2EEE4]/90 hover:text-[#F1CC70]'
                }`
              }
            >
              SHOP
            </NavLink>

            {/* Collections Mega Menu Trigger */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMegaDelayed}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={`nav-gold-underline py-1 inline-flex items-center gap-1.5 transition-colors duration-300 cursor-pointer ${
                  location.pathname.startsWith('/collections') || megaOpen
                    ? 'active text-[#F1CC70]'
                    : 'text-[#F2EEE4]/90 hover:text-[#F1CC70]'
                }`}
              >
                <span>COLLECTIONS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    megaOpen ? 'rotate-180 text-[#D6A63B]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    variants={dropdownMenuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    onMouseEnter={openMega}
                    onMouseLeave={closeMegaDelayed}
                    className="fixed left-0 right-0 top-20 mx-auto max-w-[1280px] px-6 z-50"
                  >
                    <div className="rounded-2xl bg-[#0B120E]/97 backdrop-blur-xl border border-[#D6A63B]/25 shadow-[0_24px_60px_rgba(0,0,0,0.78)] p-6 lg:p-7">
                      <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
                        <div>
                          <p className="text-[11px] tracking-[0.22em] text-[#D6A63B] uppercase font-semibold">
                            CURATED CAPSULES
                          </p>
                          <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                            SHOP BY COLLECTION
                          </h3>
                        </div>
                        <Link
                          to="/collections"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#F1CC70] hover:text-white transition-colors"
                        >
                          VIEW ALL COLLECTIONS
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-5 gap-4">
                        {COLLECTIONS.map((col) => (
                          <Link
                            key={col.id}
                            to={`/collections/${col.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#D6A63B]/60 bg-[#101812] transition-all duration-300"
                          >
                            <div className="aspect-[3/4] overflow-hidden">
                              <img
                                src={col.image}
                                alt={col.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-[#080D0A]/25 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-3.5">
                              <p className="text-[10px] tracking-[0.18em] text-[#D6A63B] uppercase mb-0.5">
                                {col.count} Pieces
                              </p>
                              <div className="flex items-center justify-between text-xs font-bold tracking-[0.12em] text-white group-hover:text-[#F1CC70] transition-colors">
                                <span>{col.name}</span>
                                <ArrowRight className="w-3.5 h-3.5 -translate-x-1 group-hover:translate-x-0.5 transition-transform" />
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/lookbook"
              className={({ isActive }) =>
                `nav-gold-underline py-1 transition-colors duration-300 ${
                  isActive ? 'active text-[#F1CC70]' : 'text-[#F2EEE4]/90 hover:text-[#F1CC70]'
                }`
              }
            >
              LOOKBOOK
            </NavLink>

            <NavLink
              to="/our-story"
              className={({ isActive }) =>
                `nav-gold-underline py-1 transition-colors duration-300 ${
                  isActive ? 'active text-[#F1CC70]' : 'text-[#F2EEE4]/90 hover:text-[#F1CC70]'
                }`
              }
            >
              OUR STORY
            </NavLink>
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search MADRO"
              className="p-2 rounded-full text-[#F2EEE4]/85 hover:text-[#F1CC70] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/account')}
              aria-label="Account"
              className="hidden sm:inline-flex p-2 rounded-full text-[#F2EEE4]/85 hover:text-[#F1CC70] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 rounded-full text-[#F2EEE4]/85 hover:text-[#F1CC70] hover:bg-white/5 transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D6A63B]" />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2 rounded-full text-[#F2EEE4]/90 hover:text-[#F1CC70] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D6A63B] text-[#080D0A] text-[10px] font-bold flex items-center justify-center leading-none"
              >
                {cartCount}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className="lg:hidden p-2 rounded-full text-[#F2EEE4] hover:text-[#F1CC70] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.36, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="w-[86%] max-w-sm h-full bg-[#080D0A] border-r border-[#D6A63B]/20 flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <MadroLogo size="sm" showTagline />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full bg-white/5 text-[#F2EEE4] hover:text-[#F1CC70]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-1">
                  {[
                    { to: '/', label: 'HOME' },
                    { to: '/shop', label: 'SHOP ALL' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="py-3 px-2 font-display text-2xl font-bold tracking-[0.1em] text-[#F2EEE4] hover:text-[#F1CC70] border-b border-white/5"
                    >
                      {item.label}
                    </Link>
                  ))}

                  <div className="border-b border-white/5">
                    <button
                      type="button"
                      onClick={() => setMobileCollectionsOpen((v) => !v)}
                      className="w-full py-3 px-2 flex items-center justify-between font-display text-2xl font-bold tracking-[0.1em] text-[#F2EEE4] hover:text-[#F1CC70]"
                    >
                      <span>COLLECTIONS</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#D6A63B] transition-transform ${
                          mobileCollectionsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileCollectionsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3 pb-3 flex flex-col gap-2"
                        >
                          <Link
                            to="/collections"
                            className="text-sm text-[#D6A63B] font-semibold tracking-wider uppercase py-1"
                          >
                            All Collections →
                          </Link>
                          {COLLECTIONS.map((c) => (
                            <Link
                              key={c.id}
                              to={`/collections/${c.slug}`}
                              className="text-sm text-[#A6AAA5] hover:text-white py-1 tracking-wide"
                            >
                              {c.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {[
                    { to: '/lookbook', label: 'LOOKBOOK' },
                    { to: '/our-story', label: 'OUR STORY' },
                    { to: '/wishlist', label: `WISHLIST (${wishlist.length})` },
                    { to: '/account', label: 'ACCOUNT' },
                    { to: '/contact', label: 'CONTACT' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="py-3 px-2 font-display text-2xl font-bold tracking-[0.1em] text-[#F2EEE4] hover:text-[#F1CC70] border-b border-white/5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-xs tracking-[0.2em] text-[#D6A63B] uppercase mb-2">
                  {BRAND.tagline}
                </p>
                <div className="flex gap-3 text-xs text-[#A6AAA5]">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F1CC70]"
                  >
                    {BRAND.instagramHandle}
                  </a>
                  <span>•</span>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F1CC70]"
                  >
                    WhatsApp Support
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
