'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PortfolioItem } from '@/data/content';

interface LightboxProps {
  item: PortfolioItem | null;
  items: PortfolioItem[];
  onClose: () => void;
  onSelect: (item: PortfolioItem) => void;
}

export default function Lightbox({ item, items, onClose, onSelect }: LightboxProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [item, items]);

  if (!item) return null;

  const currentIndex = items.findIndex((i) => i.id === item.id);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIndex]);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length;
    onSelect(items[nextIndex]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview ${item.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/95 backdrop-blur-md p-4 sm:p-6 lg:p-10 animate-fade-in"
    >
      {/* Backdrop Click */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox overlay"
        className="absolute inset-0 w-full h-full cursor-default focus:outline-none"
      />

      {/* Top Bar Controls */}
      <div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between text-cream-100 pointer-events-auto">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wideeyebrow text-terracotta-400 font-medium">
            {item.category}
          </span>
          <span className="text-stone-500">•</span>
          <span className="text-xs font-serif italic text-cream-200">
            {currentIndex + 1} of {items.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-cream-100 hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-terracotta-500"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Buttons */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous look"
        className="absolute left-4 sm:left-8 z-20 p-3 rounded-full bg-black/40 hover:bg-black/60 text-cream-100 hover:text-white transition-all backdrop-blur-sm pointer-events-auto focus-visible:ring-2 focus-visible:ring-terracotta-500"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next look"
        className="absolute right-4 sm:right-8 z-20 p-3 rounded-full bg-black/40 hover:bg-black/60 text-cream-100 hover:text-white transition-all backdrop-blur-sm pointer-events-auto focus-visible:ring-2 focus-visible:ring-terracotta-500"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl max-h-[85vh] w-full flex flex-col items-center pointer-events-auto">
        <div className="relative w-full h-[60vh] sm:h-[70vh] max-h-[750px]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="object-contain filter brightness-[0.98]"
            priority
          />
        </div>

        {/* Caption */}
        <div className="mt-4 text-center max-w-xl px-4">
          <h4 className="font-serif text-2xl sm:text-3xl text-cream-50 font-light tracking-wide">
            {item.title}
          </h4>
          {item.description && (
            <p className="mt-2 text-xs sm:text-sm text-cream-200/80 font-light leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
