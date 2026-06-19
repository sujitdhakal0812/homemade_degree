import React, { useState } from 'react';
import { TECH_STACK } from '../data/websiteData';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

export default function Technologies() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'frontend' | 'backend' | 'cloud' | 'data' | 'ai'>('all');

  const filterLists = [
    { key: 'all', label: 'All Frameworks' },
    { key: 'frontend', label: 'Frontend Client' },
    { key: 'backend', label: 'Backend Server' },
    { key: 'data', label: 'Databases' },
    { key: 'cloud', label: 'Cloud Containers' },
    { key: 'ai', label: 'Cognitive AI' },
  ];

  const filteredTech = TECH_STACK.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const renderIcon = (iconName: string, className = 'h-5 w-5 text-[#1c7a8c]') => {
    const IconComponent = (Icons as any)[iconName] || Icons.Cpu;
    return <IconComponent className={className} />;
  };

  return (
    <section id="technologies" className="py-24 bg-white text-slate-800 relative border-b border-stone-200/60">
      <div className="absolute top-1/4 left-1/4 w-[200px] h-[200px] rounded-full bg-stone-100 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="tech-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <Icons.Layers className="h-3.5 w-3.5" />
            <span>THE MODERN STACK ENSEMBLE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Our Solid Production Tooling
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We operate type-safe, community-backed libraries that provide optimal processing budgets, robust security defaults, and lightning-fast loading speed.
          </p>
        </div>

        {/* Stack Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12" id="tech-filters">
          {filterLists.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key as any)}
              className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold uppercase border transition-all ${
                activeFilter === filter.key
                  ? 'bg-[#1c7a8c]/10 text-[#1c7a8c] border-[#1c7a8c]/40 shadow-xs'
                  : 'bg-stone-50 text-slate-500 border-stone-200 hover:text-slate-900 hover:bg-stone-100/60'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5" id="tech-grid">
          {filteredTech.map((tech, index) => (
            <motion.div
              layout
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 hover:border-[#1c7a8c]/30 hover:bg-white transition-all duration-300 flex flex-col items-center text-center justify-center group gap-4 relative overflow-hidden shadow-xs"
              id={`tech-item-${tech.name.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {/* Backglow element on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#1c7a8c]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Icon Container */}
              <div className="p-3 bg-white rounded-xl border border-stone-200 group-hover:scale-110 transition-transform group-hover:border-[#1c7a8c]/40 text-[#1c7a8c]">
                {renderIcon(tech.iconName, 'h-6 w-6 text-[#1c7a8c] transition-colors')}
              </div>

              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-slate-900 font-sans">{tech.name}</h3>
                <span className="text-[9px] font-mono uppercase text-slate-400 group-hover:text-[#1c7a8c] transition-colors">
                  {tech.category} tool
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
