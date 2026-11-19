'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { siteContent } from '@/data/content';

export default function TaglineBand() {
  const { taglineBand } = siteContent;

  return (
    <section
      aria-label="Studio Philosophy"
      className="bg-cream-200/80 border-y border-stone-300/60 py-12 sm:py-16 text-espresso-900"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="w-12 h-[1px] bg-terracotta-500/60 mb-6" />
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl text-espresso-900 font-light tracking-wide leading-relaxed italic">
            &ldquo;{taglineBand.text}&rdquo;
          </p>
          <div className="w-12 h-[1px] bg-terracotta-500/60 mt-6" />
        </motion.div>
      </div>
    </section>
  );
}
