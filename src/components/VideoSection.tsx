'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Film, Volume2, Sparkles } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function VideoSection() {
  const { film } = siteContent;
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="film"
      aria-label="Cinematic Film"
      className="py-20 sm:py-28 bg-espresso-950 text-cream-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase tracking-wideeyebrow text-gold-400 font-medium mb-3">
            {film.eyebrow}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            {film.headingPrefix}
            <span className="italic font-normal text-cream-100">{film.headingItalic}</span>
          </h2>
        </div>

        {/* Video Billboard Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto aspect-[16/9] sm:aspect-[21/9] rounded-none overflow-hidden border border-white/20 shadow-2xl group cursor-pointer"
          onClick={() => setModalOpen(true)}
        >
          {/* Background Poster Image */}
          <Image
            src={film.posterImage}
            alt="Ellara Studio cinematic film vignette"
            fill
            sizes="(max-width: 1280px) 100vw, 1100px"
            className="object-cover object-[center_35%] filter brightness-[0.75] contrast-[1.1] transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-espresso-950/40 group-hover:bg-espresso-950/20 transition-colors duration-500" />

          {/* Central Play Trigger */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-cream-50/90 text-espresso-950 flex items-center justify-center shadow-2xl backdrop-blur-md group-hover:bg-terracotta-500 group-hover:text-white transition-colors duration-300"
            >
              <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-current" />
            </motion.div>

            <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/20 text-xs tracking-widest uppercase font-medium text-cream-100 group-hover:border-gold-400/60 transition-colors">
              <Film className="w-3.5 h-3.5 text-gold-400" />
              <span>{film.buttonLabel}</span>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-cream-200/80 font-light max-w-md hidden sm:block">
              {film.videoDescription}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Ellara Studio Film Reel"
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/95 backdrop-blur-lg p-4 sm:p-8"
          >
            {/* Backdrop close click */}
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close video film"
              className="absolute inset-0 w-full h-full cursor-default focus:outline-none"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-w-4xl w-full bg-black border border-stone-800 shadow-2xl overflow-hidden pointer-events-auto"
            >
              {/* Header */}
              <div className="p-4 bg-espresso-900 border-b border-stone-800 flex items-center justify-between text-cream-100">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wideeyebrow">
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  <span>Ellara Studio • Reel 00:08</span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-cream-200 hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cinematic Vignette Canvas / Video */}
              <div className="relative aspect-[16/9] w-full bg-espresso-950 flex flex-col items-center justify-center p-8 text-center">
                <Image
                  src={film.posterImage}
                  alt="Film still"
                  fill
                  className="object-cover opacity-35 filter blur-[1px]"
                />
                <div className="relative z-10 max-w-lg p-6 bg-black/60 backdrop-blur-md border border-white/15">
                  <div className="text-gold-400 text-xs uppercase tracking-widest mb-2 font-mono">
                    [ CINEMATIC TRAILER PREVIEW ]
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-cream-50 font-light mb-3">
                    Capturing Soft Moments & Timeless Craft
                  </h3>
                  <p className="text-xs sm:text-sm text-cream-200/90 leading-relaxed font-light mb-5">
                    Our films document the quiet preparations, the flutter of silks, and the radiant confidence when a bride sees her complete reflection for the very first time.
                  </p>
                  <div className="inline-flex items-center gap-2 text-xs text-stone-400 border border-stone-700 px-3 py-1">
                    <Volume2 className="w-3.5 h-3.5 text-terracotta-400" />
                    <span>Audio Mastered at 48kHz Stereo</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
