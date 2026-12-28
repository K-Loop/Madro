import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MadroCrest, MountainSilhouette } from '../components/MadroLogo';

export function NotFoundPage() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-[#080D0A] pt-24 pb-20 overflow-hidden">
      <MountainSilhouette className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-56 opacity-60" />

      <div className="relative z-10 text-center px-4 max-w-lg space-y-5">
        <MadroCrest className="w-16 h-16 mx-auto" />
        <p className="text-xs font-bold tracking-[0.3em] text-[#D6A63B] uppercase">
          ERROR 404 // OFF THE TRAIL
        </p>
        <h1 className="font-display font-black italic text-7xl sm:text-8xl text-white uppercase leading-none">
          LOST IN THE <span className="text-gold-gradient">MIST.</span>
        </h1>
        <p className="text-sm text-[#A6AAA5] leading-relaxed">
          The page or drop you&apos;re looking for has moved or no longer exists. Return to basecamp to explore the latest MADRO collection.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-7 py-3.5 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-colors"
          >
            <span>BACK TO HOME</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/shop"
            className="px-6 py-3.5 rounded-full border border-white/20 hover:border-[#D6A63B] text-xs font-bold tracking-[0.16em] uppercase text-[#F2EEE4] hover:text-[#F1CC70] transition-colors"
          >
            EXPLORE SHOP
          </Link>
        </div>
      </div>
    </div>
  );
}
