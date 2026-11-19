'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Instagram as InstagramIcon, ArrowUpRight } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Instagram() {
  const { instagram } = siteContent;

  return (
    <section
      aria-label="Instagram Moments"
      className="py-20 sm:py-28 bg-cream-50 text-espresso-900 border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
              {instagram.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-espresso-950">
              {instagram.headingPrefix}
              <span className="italic font-normal">{instagram.headingItalic}</span>
            </h2>
          </div>

          <a
            href={`https://instagram.com/${instagram.handle.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury font-medium text-espresso-900 hover:text-terracotta-600 transition-colors py-2 border-b border-espresso-900/40 hover:border-terracotta-600 w-fit"
          >
            <InstagramIcon className="w-4 h-4 text-terracotta-500" />
            <span>Follow {instagram.handle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4-Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {instagram.items.map((item, idx) => (
            <motion.a
              key={item.id}
              href={`https://instagram.com/${instagram.handle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative aspect-square w-full overflow-hidden bg-cream-200 border border-stone-200 shadow-sm block"
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.98]"
              />

              {/* Hover Overlay "View the moment" */}
              <div className="absolute inset-0 bg-espresso-950/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                <InstagramIcon className="w-5 h-5 text-gold-400 mb-2 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300" />
                <span className="text-[11px] sm:text-xs uppercase tracking-luxury font-medium text-cream-50">
                  {instagram.overlayText}
                </span>
                <p className="text-[10px] sm:text-xs text-cream-200/80 font-light mt-1.5 line-clamp-2 max-w-[180px]">
                  {item.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
