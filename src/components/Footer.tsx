'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Footer() {
  const { footer, navigation, meta } = siteContent;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-espresso-950 text-cream-100 pt-20 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-stone-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-normal uppercase block text-cream-50">
              {footer.brand}
            </span>
            <p className="font-serif italic text-lg sm:text-xl text-cream-200/90 font-light">
              {footer.tagline}
            </p>
            <p className="text-xs text-stone-400 font-light max-w-sm leading-relaxed">
              Bespoke bridal artistry, elevated occasion styling, and timeless hair design crafted with devotion to your personal aesthetic.
            </p>
            <div className="pt-2 text-xs text-stone-400">
              {meta.address}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-wideeyebrow text-gold-400 font-medium mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider text-stone-300 font-light">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-cream-50 hover:underline decoration-terracotta-500 underline-offset-4 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-cream-50 hover:underline decoration-terracotta-500 underline-offset-4 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA Box */}
          <div className="lg:col-span-4 bg-espresso-900/60 p-6 sm:p-8 border border-stone-800">
            <div className="text-[11px] uppercase tracking-wideeyebrow text-terracotta-400 font-medium mb-2">
              Begin Your Journey
            </div>
            <h4 className="font-serif text-xl sm:text-2xl text-cream-50 font-normal mb-2">
              {footer.ctaText}
            </h4>
            <p className="text-xs text-stone-300 font-light mb-6 leading-relaxed">
              {footer.ctaSubtext}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-cream-50 text-espresso-950 hover:bg-terracotta-500 hover:text-white transition-colors text-xs uppercase tracking-luxury font-medium"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Sub-strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 font-light">
          <div>{footer.copyright}</div>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-cream-100 transition-colors underline decoration-stone-600 underline-offset-4"
            >
              {footer.privacyText}
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-gold-400" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
