import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { BRAND_IMAGES } from '../data/catalog';
import { MadroCrest } from '../components/MadroLogo';

export function OurStoryPage() {
  return (
    <div className="bg-[#080D0A] min-h-screen pb-24">
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden border-b border-white/10">
        <img
          src={BRAND_IMAGES.mountainLandscape}
          alt="Misty pine forest and mountain peaks"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D0A] via-[#080D0A]/80 to-[#080D0A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A] via-transparent to-[#080D0A]/75" />

        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-3">
              <MadroCrest className="w-11 h-11" />
              <span className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase">
                THE MADRO MANIFESTO
              </span>
            </div>
            <h1 className="font-display font-black italic text-5xl sm:text-7xl text-white uppercase leading-[0.88]">
              DARE TO <span className="text-gold-gradient">BE DIFFERENT.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#F2EEE4]/85 leading-relaxed">
              Born between untamed mountain ridges and relentless city streets, MADRO was created for those who refuse to wear disposable trends.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 space-y-20">
        {/* Split Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#D6A63B] uppercase">
              NOT MADE TO BLEND IN
            </p>
            <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.94]">
              FASHION IS HOW YOU EXPRESS WHO YOU ARE.
            </h2>
            <p className="text-sm sm:text-base text-[#A6AAA5] leading-relaxed">
              We started MADRO with a single frustration: graphic streetwear either looked sharp online and fell apart after two washes, or came wrapped in empty hype with generic blanks.
            </p>
            <p className="text-sm sm:text-base text-[#A6AAA5] leading-relaxed">
              Every MADRO silhouette begins with custom-milled 240–260 GSM ring-spun cotton jersey and 420 GSM French terry fleece. We cut our own boxy drop-shoulder patterns and finish every graphic using high-density puff, crackle, and metallic inks that age with character.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#D6A63B]/25 aspect-[16/10] bg-[#101812]">
              <img
                src={BRAND_IMAGES.identityMountainBack}
                alt="MADRO mountain identity back print"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Layers,
              title: 'HEAVYWEIGHT ARCHITECTURE',
              desc: '240–420 GSM bio-washed fabrics with reinforced 1.2-inch collars and double-needle seams engineered to hold shape.',
            },
            {
              icon: Sparkles,
              title: 'TACTILE PRINT CRAFT',
              desc: 'Multi-pass emerald, crimson, and metallic gold screenprints cured for long-wear elasticity and zero cracking.',
            },
            {
              icon: Compass,
              title: 'ALPINE NOIR DNA',
              desc: 'Deep pine greens, obsidian blacks, raw cream, and gold accents inspired by high-altitude solitude and bold individuality.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="p-7 rounded-2xl bg-[#101812] border border-white/10 hover:border-[#D6A63B]/45 transition-colors space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#080D0A] border border-[#D6A63B]/35 flex items-center justify-center text-[#D6A63B]">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#A6AAA5] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Craft Close-up Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-[#101812]">
              <img
                src={BRAND_IMAGES.fabricCraft}
                alt="Close-up of MADRO heavyweight cotton and print craft"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#D6A63B] uppercase">
              SMALL-BATCH PRECISION
            </p>
            <h2 className="font-display font-black italic text-4xl sm:text-5xl text-white uppercase leading-[0.94]">
              BUILT TO OUTLAST THE SEASON.
            </h2>
            <p className="text-sm sm:text-base text-[#A6AAA5] leading-relaxed">
              We release in focused numbered drops rather than endless seasonal landfill. Each piece is inspected stitch-by-stitch before leaving our studio.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop"
                className="px-7 py-3.5 rounded-full bg-[#D6A63B] hover:bg-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>EXPLORE DROP 04</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/lookbook"
                className="px-6 py-3.5 rounded-full border border-white/20 hover:border-[#D6A63B] text-xs font-bold tracking-[0.16em] uppercase text-[#F2EEE4] hover:text-[#F1CC70] transition-colors"
              >
                VIEW LOOKBOOK
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
