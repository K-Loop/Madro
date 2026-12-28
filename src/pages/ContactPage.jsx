import React, { useState } from 'react';
import { Instagram, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: 'Sizing & Fit', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please complete all fields before sending');
      return;
    }
    showToast('Inquiry received! Our team will respond shortly.');
    setForm({ name: '', email: '', subject: 'Sizing & Fit', message: '' });
  };

  return (
    <div className="pt-28 pb-24 bg-[#080D0A] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.26em] text-[#D6A63B] uppercase mb-2">
            CUSTOMER CONCIERGE
          </p>
          <h1 className="font-display font-black italic text-5xl sm:text-6xl text-white uppercase leading-[0.9]">
            CONTACT MADRO
          </h1>
          <p className="text-sm sm:text-base text-[#A6AAA5] mt-3">
            Questions about sizing, custom batch prints, or drop availability? Connect with our studio team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-2xl bg-[#101812] border border-white/10 hover:border-[#D6A63B]/60 transition-colors"
            >
              <div className="flex items-center gap-3 text-[#D6A63B] mb-2">
                <MessageCircle className="w-5 h-5" />
                <span className="text-xs font-bold tracking-[0.18em] uppercase">
                  WHATSAPP CONCIERGE
                </span>
              </div>
              <p className="text-lg font-semibold text-white">{BRAND.whatsappDisplay}</p>
              <p className="text-xs text-[#A6AAA5] mt-1">Fastest response · Mon–Sat, 10 AM – 8 PM IST</p>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-2xl bg-[#101812] border border-white/10 hover:border-[#D6A63B]/60 transition-colors"
            >
              <div className="flex items-center gap-3 text-[#D6A63B] mb-2">
                <Instagram className="w-5 h-5" />
                <span className="text-xs font-bold tracking-[0.18em] uppercase">
                  INSTAGRAM
                </span>
              </div>
              <p className="text-lg font-semibold text-white">{BRAND.instagramHandle}</p>
              <p className="text-xs text-[#A6AAA5] mt-1">Lookbooks, drop teasers & community fits</p>
            </a>

            <div className="p-6 rounded-2xl bg-[#101812] border border-white/10 space-y-3">
              <div className="flex items-center gap-3 text-sm text-[#F2EEE4]">
                <Mail className="w-4 h-4 text-[#D6A63B]" />
                <span>{BRAND.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#A6AAA5]">
                <MapPin className="w-4 h-4 text-[#D6A63B]" />
                <span>Bengaluru, India · Worldwide Express Shipping</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#101812] border border-white/10 space-y-5"
            >
              <h2 className="font-display text-3xl font-bold text-white uppercase">
                SEND A MESSAGE
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                  Topic
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                >
                  <option>Sizing & Fit</option>
                  <option>Custom Prints & Bulk</option>
                  <option>Shipping & Exchanges</option>
                  <option>Press & Collaborations</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#A6AAA5] uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full bg-[#080D0A] border border-white/15 focus:border-[#D6A63B] rounded-xl px-4 py-3 text-sm text-white focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D6A63B] to-[#F1CC70] text-[#080D0A] text-xs font-extrabold tracking-[0.16em] uppercase inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
