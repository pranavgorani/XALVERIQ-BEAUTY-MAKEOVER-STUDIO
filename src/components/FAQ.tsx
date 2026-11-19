'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight, HelpCircle } from 'lucide-react';
import { siteContent, FaqItem } from '@/data/content';

export default function FAQ() {
  const { faq } = siteContent;
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id || null);

  const toggleAccordion = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="py-24 sm:py-32 bg-cream-50 text-espresso-900 border-b border-stone-200/80"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
            {faq.eyebrow}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight leading-tight">
            {faq.headingPrefix}
            <span className="italic font-normal">{faq.headingItalic}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-espresso-800/80 font-light max-w-lg mx-auto">
            Essential details regarding atelier bookings, bridal timelines, and consultation policies.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faq.items.map((item: FaqItem, idx: number) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`border transition-all duration-300 ${
                  isOpen
                    ? 'bg-cream-100 border-stone-300 shadow-sm'
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-serif text-lg sm:text-xl text-terracotta-600 font-medium tracking-widest">
                      {item.number}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-espresso-950 font-normal">
                      {item.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-espresso-900 text-cream-50 border-espresso-900'
                        : 'bg-cream-100 text-espresso-800'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-7 sm:px-7 sm:pb-8 pt-0 pl-14 sm:pl-16">
                        <div className="w-8 h-[1px] bg-terracotta-400 mb-4" />
                        <p className="text-sm sm:text-base text-espresso-800/90 leading-relaxed font-light">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ Bottom CTA */}
        <div className="mt-14 sm:mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-espresso-900 text-cream-100 hover:bg-terracotta-600 transition-colors text-xs uppercase tracking-luxury font-medium shadow-sm"
          >
            <HelpCircle className="w-4 h-4 text-gold-400" />
            <span>{faq.ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
