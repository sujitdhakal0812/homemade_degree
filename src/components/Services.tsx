import React from 'react';
import { SERVICES_DATA } from '../data/websiteData';
import { Service } from '../types';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onOpenConsultation: () => void;
  onNavigate: (view: 'home' | 'services' | 'service-detail', serviceId?: string | null) => void;
}

export default function Services({ onOpenConsultation, onNavigate }: ServicesProps) {
  // Dynamic Lucide-react icon rendering helper
  const renderIcon = (iconName: string, className = 'h-6 w-6 text-[#1c7a8c]') => {
    const IconComponent = (Icons as any)[iconName] || Icons.Cpu;
    return <IconComponent className={className} />;
  };

  return (
    <section id="services" className="py-12 bg-stone-50 text-slate-800 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4" id="services-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <Icons.Cpu className="h-3.5 w-3.5" />
            <span>EXPERT IT REPERTOIRE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Our Enterprise & Custom Solutions
          </h2>
          <p className="text-slate-600 sm:text-lg max-w-xl mx-auto leading-relaxed">
            From modern responsive interfaces to cognitive AI orchestration, we build digital infrastructure designed specifically to advance your market footprint.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group p-8 rounded-3xl bg-white border border-stone-200/80 hover:border-[#1c7a8c]/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50"
              id={`service-card-${service.id}`}
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className={`inline-flex items-center justify-center p-3.5 rounded-2xl bg-stone-50 border border-stone-100 transition-all duration-300 group-hover:scale-105 group-hover:border-[#1c7a8c]/30`}>
                  {renderIcon(service.iconName, 'h-6 w-6 text-[#1c7a8c] transition-colors')}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1c7a8c] transition-colors font-sans">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans min-h-[70px]">
                    {service.description}
                  </p>
                </div>

                {/* Inline Features */}
                <ul className="space-y-2 pt-4 border-t border-stone-100">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                      <Icons.ChevronRight className="h-3 w-3 text-[#1c7a8c] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action buttons inside card */}
              <div className="pt-8 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('service-detail', service.id)}
                  className="text-xs font-bold text-[#1c7a8c] hover:text-[#155a68] transition-colors flex items-center gap-1 py-1"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span>Analyze Scope</span>
                  <Icons.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={onOpenConsultation}
                  className="rounded-xl bg-stone-50 border border-stone-100 hover:bg-[#1c7a8c] hover:text-white hover:border-[#1c7a8c] text-xs text-slate-600 font-bold uppercase tracking-wider px-4 py-2 transition-all"
                >
                  Book Plan
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
