'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      aria-label="Welcome to Ellara Studio"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pb-12 overflow-hidden bg-espresso-950 text-white"
    >
      {/* Background Media with Subtle Parallax / Warm Lighting */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.posterImage}
          alt="Ellara Studio luxury beauty, bridal makeup, and timeless hair artistry"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-[center_35%] filter brightness-[0.78] contrast-[1.08] scale-[1.02]"
        />
        {/* Editorial Vignette & Warm Tint Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-900/40 to-espresso-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(24,19,17,0.5)_100%)] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center my-auto flex flex-col items-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/25 backdrop-blur-md border border-white/15 mb-6 text-cream-200"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[11px] sm:text-xs tracking-wideeyebrow uppercase font-medium">
            {hero.eyebrow}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-light tracking-tight leading-[1.12] sm:leading-[1.1] text-cream-50 max-w-4xl"
        >
          {hero.headingPrefix}
          <span className="italic font-normal text-cream-100 underline decoration-terracotta-400/40 decoration-1 underline-offset-8">
            {hero.headingItalic}
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-7 text-base sm:text-lg md:text-xl text-cream-100/90 font-light max-w-2xl leading-relaxed tracking-wide font-sans"
        >
          {hero.subtext}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-luxury font-medium bg-cream-50 text-espresso-950 hover:bg-terracotta-500 hover:text-white transition-all duration-300 shadow-lg shadow-black/20"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-luxury font-medium text-cream-100 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md transition-all duration-300"
          >
            {hero.ctaSecondary}
          </a>
        </motion.div>
      </div>

      {/* Bottom Strip & Scroll Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full mt-8">
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-cream-200/80 tracking-widest uppercase font-light">
          <div>{hero.bottomStrip}</div>

          <a
            href="#services"
            className="group inline-flex items-center gap-2 hover:text-white transition-colors duration-300 py-1"
            aria-label="Scroll to discover services"
          >
            <span className="text-[10px] sm:text-[11px] tracking-wideeyebrow font-medium">
              {hero.scrollIndicator}
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce text-gold-400 group-hover:text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
