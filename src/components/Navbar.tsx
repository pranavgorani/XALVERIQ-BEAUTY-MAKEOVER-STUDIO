'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream-100/90 backdrop-blur-md shadow-sm border-b border-stone-200/60 py-3.5 text-espresso-900'
          : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="#hero"
          className="group flex flex-col items-start focus:outline-none"
        >
          <span className="font-serif text-xl sm:text-2xl tracking-[0.25em] font-normal uppercase transition-colors">
            ELLARA STUDIO
          </span>
          <span
            className={`text-[9px] uppercase tracking-[0.3em] font-sans font-light -mt-1 ${
              isScrolled ? 'text-espresso-800/70' : 'text-cream-200/80'
            }`}
          >
            Artistry & Atelier
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10 text-xs font-medium tracking-[0.2em] uppercase">
          {siteContent.navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`relative py-1 transition-colors duration-300 hover:text-terracotta-500 focus-visible:ring-1 focus-visible:ring-terracotta-500 rounded-sm ${
                isScrolled ? 'text-espresso-800 hover:text-terracotta-600' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-terracotta-500 transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 border rounded-none ${
              isScrolled
                ? 'bg-espresso-900 text-cream-100 hover:bg-terracotta-600 hover:border-terracotta-600 border-espresso-900 shadow-sm'
                : 'bg-white/10 hover:bg-white text-white hover:text-espresso-900 border-white/60 backdrop-blur-sm shadow-sm'
            }`}
          >
            <span>Book Now</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className={`md:hidden p-2 rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500 ${
            isScrolled ? 'text-espresso-900' : 'text-white'
          }`}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-full bg-cream-100/98 backdrop-blur-xl border-b border-stone-200/80 shadow-2xl transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-[420px] opacity-100 py-6' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col space-y-4">
          {siteContent.navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.2em] uppercase text-espresso-900 hover:text-terracotta-600 py-2 border-b border-stone-200/50 flex items-center justify-between"
            >
              <span>{item.name}</span>
              <ArrowUpRight className="w-4 h-4 text-espresso-700/60" />
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center block px-6 py-3 bg-espresso-900 text-cream-100 text-xs uppercase tracking-[0.25em] font-medium hover:bg-terracotta-600 transition-colors shadow-sm"
            >
              Book Your Appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
