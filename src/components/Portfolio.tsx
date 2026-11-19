'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Maximize2 } from 'lucide-react';
import { siteContent, PortfolioItem } from '@/data/content';
import Lightbox from './Lightbox';

export default function Portfolio() {
  const { portfolio } = siteContent;
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeTab === 'All'
      ? portfolio.items
      : portfolio.items.filter((item) => item.category === activeTab);

  return (
    <section
      id="portfolio"
      aria-label="Portfolio and Atelier Looks"
      className="py-24 sm:py-32 bg-cream-50 text-espresso-900 border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header & Filter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-stone-200">
          <div>
            <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
              {portfolio.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight">
              {portfolio.headingPrefix}
              <span className="italic font-normal">{portfolio.headingItalic}</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            {/* Looks Counter */}
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wideeyebrow font-medium text-espresso-700 bg-cream-200/70 px-3.5 py-1.5 border border-stone-300/50">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span>
                {String(filteredItems.length).padStart(2, '0')} SELECTED LOOKS
              </span>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {portfolio.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-luxury transition-all duration-300 font-medium border ${
                    activeTab === cat
                      ? 'bg-espresso-900 text-cream-50 border-espresso-900 shadow-sm'
                      : 'bg-transparent text-espresso-800 hover:text-espresso-950 border-stone-300/80 hover:border-espresso-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer overflow-hidden bg-cream-100 border border-stone-200/80 shadow-sm"
                onClick={() => setSelectedItem(item)}
              >
                {/* Image */}
                <div className={`relative ${item.aspect} w-full overflow-hidden bg-cream-200`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.97]"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/20 to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-cream-50/90 backdrop-blur-md text-espresso-900 text-[10px] uppercase tracking-wideeyebrow font-medium border border-stone-200">
                    {item.category}
                  </div>

                  {/* View Details Icon Overlay */}
                  <div className="absolute top-4 right-4 p-2 bg-espresso-950/60 backdrop-blur-sm rounded-full text-cream-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>

                  {/* Bottom Title on Hover */}
                  <div className="absolute bottom-0 inset-x-0 p-6 text-cream-50 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif text-2xl font-light tracking-wide text-white drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream-200/90 font-light mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Wide Salon Interior Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mt-20 sm:mt-28 relative rounded-none overflow-hidden border border-stone-200 bg-cream-100 shadow-md"
        >
          <div className="relative h-80 sm:h-96 lg:h-[480px] w-full">
            <Image
              src={portfolio.interiorBanner.image}
              alt="Ellara Studio luxurious salon interior atelier"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-center filter brightness-[0.88] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-espresso-950/30 to-espresso-950/40" />

            {/* Overlay Caption */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 lg:p-16 max-w-2xl text-cream-50">
              <span className="text-xs uppercase tracking-wideeyebrow text-gold-400 font-medium mb-2">
                The Atelier Environment
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
                {portfolio.interiorBanner.caption}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-cream-100/90 font-light leading-relaxed">
                {portfolio.interiorBanner.subcaption}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        item={selectedItem}
        items={portfolio.items}
        onClose={() => setSelectedItem(null)}
        onSelect={(item) => setSelectedItem(item)}
      />
    </section>
  );
}
