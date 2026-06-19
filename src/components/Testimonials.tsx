import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/websiteData';
import { Quote, MessageSquare, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS_DATA[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-stone-50 text-slate-800 relative border-b border-stone-200/60">
      <div className="absolute bottom-1/4 right-1/4 w-[250px] h-[250px] rounded-full bg-stone-200/20 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="testimonials-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>HEARD ON THE STAGING ENVIRONMENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Trusted By Scale Operators
          </h2>
          <p className="text-slate-650 text-slate-600 text-sm sm:text-base leading-relaxed">
            Read what regional tech executives, hotel chains, and platform founders say about their experience working alongside Homemade Degree.
          </p>
        </div>

        {/* Testimonials Slider Container (Interactive) */}
        <div className="relative" id="testi-view-slider">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-white border border-stone-200/85 p-8 sm:p-12 shadow-md relative text-left"
            >
              {/* Giant quote icon */}
              <Quote className="absolute right-8 top-8 h-20 w-20 text-stone-100 pointer-events-none" />

              <div className="space-y-6">
                {/* Five Star rating */}
                <div className="flex gap-1" aria-label="5 stars rating">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-slate-800 text-base sm:text-lg lg:text-xl font-medium leading-relaxed font-sans italic">
                  "{current.review}"
                </blockquote>

                {/* Client Profile */}
                <div className="flex items-center gap-4 pt-6 border-t border-stone-100 max-w-[400px]">
                  <img
                    src={current.avatarUrl}
                    alt={`${current.name} portrait`}
                    className="h-12 w-12 rounded-full object-cover border border-[#1c7a8c]/20"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <cite className="not-italic text-sm sm:text-base font-bold text-slate-900 font-sans block">
                      {current.name}
                    </cite>
                    <span className="text-[11px] sm:text-xs text-slate-500 font-mono uppercase block">
                      {current.role} • <strong className="text-[#1c7a8c] font-bold">{current.company}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls buttons */}
          <div className="flex justify-end gap-3 pt-6" id="testimonials-controls">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-stone-250 border-stone-200 bg-white hover:bg-stone-50 hover:text-slate-900 text-slate-500 transition-all focus:outline-none shadow-sm active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 hover:text-slate-900 text-slate-500 transition-all focus:outline-none shadow-sm active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
