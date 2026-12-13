'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera as Instagram, CheckCircle2, BookOpen, X, ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function About() {
  const { about } = siteContent;
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section
      id="about"
      aria-label="About Ellara Studio"
      className="py-24 sm:py-32 bg-cream-100 text-espresso-900 border-b border-stone-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-stone-300/80 bg-cream-200 shadow-xl">
              <Image
                src={about.image}
                alt="Ellara Studio fine artistry tools, bespoke pigments, and skincare rituals"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center filter brightness-[0.98]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/60 via-transparent to-transparent" />
            </div>

            {/* Accent Floating Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:-right-6 bg-cream-50 p-5 sm:p-6 border border-stone-300 shadow-lg max-w-[240px]">
              <div className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal italic">
                Est. 2019
              </div>
              <p className="text-[11px] text-espresso-800/80 uppercase tracking-widest mt-1 font-sans font-medium">
                Seven Years of Timeless Bridal & Fashion Artistry
              </p>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center mt-6 lg:mt-0"
          >
            <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
              {about.eyebrow}
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight leading-tight">
              {about.headingPrefix}
              <span className="italic font-normal">{about.headingItalic}</span>
            </h2>

            {/* Lead Body Paragraph */}
            <p className="mt-6 text-base sm:text-lg text-espresso-850 font-light leading-relaxed font-sans">
              {about.body}
            </p>

            {/* Four Feature Chips */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {about.chips.map((chip, idx) => (
                <div
                  key={chip}
                  className="flex items-center gap-3 p-3.5 bg-cream-50 border border-stone-200/90 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                  <span className="text-xs uppercase tracking-wider text-espresso-900 font-medium font-sans">
                    {chip}
                  </span>
                </div>
              ))}
            </div>

            {/* Links & Socials */}
            <div className="mt-10 pt-8 border-t border-stone-300/80 flex flex-wrap items-center justify-between gap-6">
              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-luxury font-medium text-espresso-900 hover:text-terracotta-600 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-terracotta-500" />
                <span>{about.storyLinkText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={`https://instagram.com/${about.instagramHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-espresso-800 hover:text-terracotta-600 transition-colors tracking-wide font-sans font-medium"
              >
                <Instagram className="w-4 h-4 text-terracotta-500" />
                <span>Follow on Instagram {about.instagramHandle}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Story Drawer/Modal */}
      <AnimatePresence>
        {storyOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Our Studio Story"
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/80 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-lg w-full bg-cream-50 p-8 sm:p-10 border border-stone-300 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                className="absolute top-5 right-5 p-2 text-espresso-700 hover:text-espresso-950"
                aria-label="Close story"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-2">
                Atelier Heritage
              </div>
              <h3 className="font-serif text-3xl font-light text-espresso-950 mb-4">
                The Ellara Philosophy
              </h3>
              <p className="text-sm text-espresso-800 leading-relaxed font-light mb-4">
                {about.storyDetails}
              </p>
              <p className="text-sm text-espresso-800 leading-relaxed font-light">
                Every product in our kit is hand-selected from top dermatological and luxury houses to ensure gentle compatibility with your skin, sublime longevity under camera flashes, and weightless comfort.
              </p>

              <div className="mt-6 pt-4 border-t border-stone-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="px-5 py-2 bg-espresso-900 text-cream-100 text-xs uppercase tracking-widest font-medium hover:bg-terracotta-600 transition-colors"
                >
                  Close Story
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}