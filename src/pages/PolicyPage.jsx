import React from 'react';
import { Link } from 'react-router-dom';

const POLICY_COPY = {
  shipping: {
    eyebrow: 'LOGISTICS & DISPATCH',
    title: 'SHIPPING & DELIVERY',
    sections: [
      {
        heading: 'Dispatch Timeline',
        body: 'All in-stock MADRO pieces are quality-checked, folded in custom dust sleeves, and dispatched within 24–48 business hours from our Bengaluru studio.',
      },
      {
        heading: 'Domestic Express Delivery',
        body: 'Complimentary express shipping applies automatically on orders of ₹1,999 and above across India. Standard delivery takes 3–5 business days across metro cities and 5–7 days elsewhere.',
      },
      {
        heading: 'International Orders',
        body: 'Worldwide DHL / FedEx shipping is available via MADRO WhatsApp Concierge with tracked customs clearance.',
      },
    ],
  },
  returns: {
    eyebrow: 'EXCHANGES & REFUNDS',
    title: 'RETURNS & EXCHANGE POLICY',
    sections: [
      {
        heading: '7-Day Easy Size Exchange',
        body: 'Need a different boxy drape? Request a size exchange within 7 days of delivery as long as the garment is unworn, unwashed, and has original hangtags intact.',
      },
      {
        heading: 'Defects or Print Issues',
        body: 'Every garment undergoes manual inspection prior to packing. In the rare event of a manufacturing flaw, we arrange a complimentary pickup and immediate replacement or full refund.',
      },
    ],
  },
  privacy: {
    eyebrow: 'DATA PROTECTION',
    title: 'PRIVACY POLICY',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'MADRO collects only the contact details and preferences you explicitly share when joining drop alerts, contacting concierge, or submitting order inquiries.',
      },
      {
        heading: 'Zero Third-Party Selling',
        body: 'We never sell, rent, or trade your personal information. Local cart and wishlist storage stays directly in your browser unless you initiate an inquiry.',
      },
    ],
  },
  terms: {
    eyebrow: 'BRAND TERMS',
    title: 'TERMS & CONDITIONS',
    sections: [
      {
        heading: 'Intellectual Property',
        body: 'All MADRO trademarks, mountain crest emblems, graphic artworks, lookbook photography, and garment designs are the exclusive property of MADRO.',
      },
      {
        heading: 'Limited Edition Pricing',
        body: 'Numbered capsule drops are produced in limited quantities. Prices are listed in Indian Rupees (INR) inclusive of applicable taxes.',
      },
    ],
  },
};

export function PolicyPage({ type = 'shipping' }) {
  const data = POLICY_COPY[type] || POLICY_COPY.shipping;

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
        <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
          {data.eyebrow}
        </p>
        <h1 className="font-display font-black italic text-4xl sm:text-6xl text-white uppercase mb-10">
          {data.title}
        </h1>

        <div className="space-y-6">
          {data.sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-6 rounded-2xl bg-[#101812] border border-white/10 space-y-2"
            >
              <h2 className="font-display text-2xl font-bold text-[#F1CC70] uppercase">
                {sec.heading}
              </h2>
              <p className="text-sm text-[#A6AAA5] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/shop"
            className="text-xs font-bold tracking-[0.16em] uppercase text-[#D6A63B] hover:text-[#F1CC70]"
          >
            ← Back to MADRO Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
