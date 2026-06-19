import React, { useState, useEffect, useRef } from 'react';
import { STATS_DATA } from '../data/websiteData';
import { Award, TrendingUp, Handshake, CalendarRange } from 'lucide-react';
import { motion } from 'motion/react';

export default function Stats() {
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    projects: 0,
    clients: 0,
    engineers: 0,
    experience: 0,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 1200; // ms
    const steps = 40;
    const stepTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      
      setCounts({
        projects: Math.min(Math.round((STATS_DATA[0].value / steps) * stepCount), STATS_DATA[0].value),
        clients: Math.min(Math.round((STATS_DATA[1].value / steps) * stepCount), STATS_DATA[1].value),
        engineers: Math.min(Math.round((STATS_DATA[2].value / steps) * stepCount), STATS_DATA[2].value),
        experience: Math.min(Math.round((STATS_DATA[3].value / steps) * stepCount), STATS_DATA[3].value),
      });

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted]);

  const icons = [
    <Award className="h-5 w-5 text-[#1c7a8c]" id="stat-icon-0" />,
    <Handshake className="h-5 w-5 text-[#1c7a8c]" id="stat-icon-1" />,
    <TrendingUp className="h-5 w-5 text-[#1c7a8c]" id="stat-icon-2" />,
    <CalendarRange className="h-5 w-5 text-[#1c7a8c]" id="stat-icon-3" />,
  ];

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="py-12 bg-white border-y border-stone-200/80 text-slate-800 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12" id="stats-grid">
          {STATS_DATA.map((stat, i) => {
            const currentVal = counts[stat.id] || 0;
            // Format customer satisfaction showing fraction neatly
            const renderValue = stat.id === 'clients' 
              ? `${(currentVal / 10).toFixed(1)}%` 
              : `${currentVal}${stat.suffix}`;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-stone-50/65 transition-colors"
                id={`stat-container-${stat.id}`}
              >
                {/* Visual Icon */}
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-100 shrink-0">
                  {icons[i]}
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 font-mono block">
                    {renderValue}
                  </span>
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-slate-700 font-sans tracking-wide uppercase">
                      {stat.label}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-sans leading-tight">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
