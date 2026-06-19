import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/websiteData';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const renderIcon = (iconName: string, className = 'h-5 w-5 text-[#1c7a8c]') => {
    const IconComponent = (Icons as any)[iconName] || Icons.Cpu;
    return <IconComponent className={className} />;
  };

  return (
    <section id="process" className="py-24 bg-stone-50 text-slate-800 relative border-b border-stone-200/60">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-stone-200/25 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4" id="process-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <Icons.Layers className="h-3.5 w-3.5" />
            <span>OUR ARCHITECTURAL TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            How We Execute From Concept to Code
          </h2>
          <p className="text-slate-600 sm:text-lg max-w-xl mx-auto leading-relaxed">
            Crafting software isn’t just about typing functions. Our step-by-step workflow ensures your systems are secure, accessible, and high-performance.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="process-timeline">
          
          {/* Steps selector columns (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {PROCESS_STEPS.map((step) => {
              const isActive = activeStep === step.number;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(step.number)}
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex gap-5 items-start ${
                    isActive
                      ? 'bg-white border-[#1c7a8c] shadow-md shadow-stone-200/60'
                      : 'bg-white/50 border-stone-200/60 hover:border-stone-300 hover:bg-white'
                  }`}
                  id={`process-step-${step.number}`}
                >
                  {/* Step Number Badge */}
                  <div
                    className={`flex items-center justify-center h-10 w-10 rounded-xl font-mono text-sm font-black border uppercase shrink-0 transition-all ${
                      isActive
                        ? 'bg-[#1c7a8c] text-white border-[#1c7a8c]'
                        : 'bg-stone-50 text-slate-400 border-stone-200'
                    }`}
                  >
                    0{step.number}
                  </div>

                  {/* Title & Body content */}
                  <div className="space-y-1">
                    <h3
                      className={`text-base sm:text-md font-bold font-sans transition-colors ${
                        isActive ? 'text-[#1c7a8c]' : 'text-slate-800'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Focal Interactive View (Right 5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24" id="process-focal-view">
            <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md relative overflow-hidden">
              {/* Abs decoration */}
              <div className="absolute right-0 top-0 w-24 h-24 bg-[#1c7a8c]/5 rounded-bl-[100px] pointer-events-none" />

              {/* Header inside display */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <span className="text-[9px] font-mono text-[#1c7a8c] tracking-widest uppercase font-bold">
                  FOCUS SCREEN
                </span>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-200" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-200" />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* Step info block */}
              {PROCESS_STEPS.map((step) => {
                if (step.number !== activeStep) return null;
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                    id={`focal-content-${step.number}`}
                  >
                    {/* Big Icon Container */}
                    <div className="h-14 w-14 rounded-2xl bg-[#1c7a8c]/10 border border-[#1c7a8c]/20 flex items-center justify-center text-[#1c7a8c]">
                      {renderIcon(step.iconName, 'h-7 w-7 text-[#1c7a8c]')}
                    </div>

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-[#1c7a8c] font-black uppercase tracking-widest">
                        Phase 0{step.number} of Agile Release cycle
                      </div>
                      <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        Applying custom safeguards and precision milestones at this step removes visual glitches, limits runtime performance throttling, and aligns backend APIs cleanly with your launch objectives.
                      </p>
                    </div>

                    {/* Interactive progress meter mock */}
                    <div className="border-t border-stone-100 pt-4 space-y-2 select-none font-sans">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        <span>Milestone completion</span>
                        <span className="font-bold text-[#1c7a8c]">{Math.round((step.number / 6) * 100)}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(step.number / 6) * 100}%` }}
                          transition={{ duration: 0.5 }}
                          className="h-full bg-[#1c7a8c] rounded-full"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
