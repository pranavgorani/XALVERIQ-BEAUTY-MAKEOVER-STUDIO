'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { siteContent, ServiceItem } from '@/data/content';

export default function Services() {
  const { services } = siteContent;

  const handleSelectService = (serviceTitle: string) => {
    // Select service dropdown in contact form and scroll smoothly
    const serviceInput = document.getElementById('service-select') as HTMLSelectElement | null;
    if (serviceInput) {
      serviceInput.value = serviceTitle;
      serviceInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="py-24 sm:py-32 bg-cream-100 text-espresso-900 border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3"
          >
            {services.eyebrow}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight leading-tight"
          >
            {services.headingPrefix}
            <span className="italic font-normal">{services.headingItalic}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-espresso-800/80 font-light leading-relaxed max-w-xl"
          >
            {services.subheading}
          </motion.p>
        </div>

        {/* Services Grid (5 Cards) */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.items.map((item: ServiceItem, idx: number) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className={`group relative flex flex-col bg-cream-50 border border-stone-200/90 shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden ${
                idx === 3 ? 'lg:col-span-1' : ''
              }`}
            >
              {/* Image Container with Zoom effect */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-cream-200">
                <Image
                  src={item.image}
                  alt={`${item.title} at Ellara Studio`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.96]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                {/* Top Number Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-cream-100/90 backdrop-blur-md text-espresso-900 font-serif text-sm tracking-widest border border-stone-300/60 shadow-sm">
                  {item.number}
                </div>

                {/* Duration Badge if available */}
                {item.duration && (
                  <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 bg-espresso-950/80 backdrop-blur-md text-cream-100 text-[11px] tracking-wider uppercase font-sans">
                    <Clock className="w-3 h-3 text-gold-400" />
                    <span>{item.duration}</span>
                  </div>
                )}
              </div>

              {/* Content Block */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between bg-cream-50">
                <div>
                  <h3 className="font-serif text-2xl sm:text-2xl text-espresso-950 font-normal tracking-wide group-hover:text-terracotta-700 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-espresso-800/85 leading-relaxed font-light">
                    {item.description}
                  </p>

                  {/* Curated Tags */}
                  {item.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-cream-200/70 text-espresso-800 border border-stone-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Explore Service CTA */}
                <div className="mt-6 pt-5 border-t border-stone-200/80 flex items-center justify-between">
                  <a
                    href="#contact"
                    onClick={() => handleSelectService(item.title)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury font-medium text-espresso-900 group-hover:text-terracotta-600 transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-terracotta-500" />
                  </a>
                  <span className="text-xs text-stone-600 font-serif italic">
                    By Appointment
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-12 text-center text-xs text-espresso-700 font-light italic tracking-wide max-w-2xl mx-auto">
          {services.footnote}
        </div>
      </div>
    </section>
  );
}
