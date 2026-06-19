import React, { useState } from 'react';
import { FAQ_DATA } from '../data/websiteData';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-stone-50 text-slate-800 relative border-b border-stone-200/60 text-left">
      <div className="absolute top-1/4 right-1/4 w-[200px] h-[200px] rounded-full bg-stone-200/25 blur-[100px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="faq-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>ACCORDION ARCHIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Frequently Analyzed Enquiries
          </h2>
          <p className="text-slate-655 text-slate-600 text-sm sm:text-base leading-relaxed text-center">
            Get insight on how we maintain codebase safety, SLA schedules, in-house technical integration compatibility, and cloud pricing brackets.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4" id="faq-accordions-group">
          {FAQ_DATA.map((item) => {
            const isOpen = openFAQ === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden transition-all duration-300 shadow-xs"
                id={`faq-accordion-item-${item.id}`}
              >
                {/* Trigger */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 hover:bg-stone-50/40 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/25"
                  id={`faq-trigger-${item.id}`}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-930 text-slate-900 font-sans pr-4 leading-normal">
                    {item.question}
                  </span>
                  <span className="shrink-0 rounded-xl p-1.5 bg-stone-50 text-slate-400 border border-stone-100">
                    {isOpen ? <ChevronUp className="h-4 w-4 text-[#1c7a8c]" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </button>

                {/* Animated Body panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="border-t border-stone-100 p-5 sm:p-6 bg-stone-50/30">
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                          {item.answer}
                        </p>
                        
                        <div className="mt-4 flex items-center gap-2">
                          <span className="text-[9px] font-mono text-[#1c7a8c] uppercase font-bold tracking-wider">
                            Category: {item.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
