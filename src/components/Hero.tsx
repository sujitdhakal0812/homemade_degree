import React from 'react';
import { ArrowUpRight, ShieldCheck, Zap, Sparkles, Terminal, Code } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenConsultation: () => void;
  onNavigate: (view: 'home' | 'services' | 'service-detail', serviceId?: string | null) => void;
}

export default function Hero({ onOpenConsultation, onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-stone-50 text-slate-800"
    >
      {/* Decorative Warm Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-[#1c7a8c]/5 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] rounded-full bg-emerald-700/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern Background - Slate tint */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left: Headlines & Controls */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8" id="hero-left-col">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs text-[#1c7a8c] font-mono font-bold uppercase tracking-wider shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#1c7a8c]" />
              <span>HOMEMADE CARE • ENTERPRISE STANDARDS</span>
            </motion.div>

            {/* Main Display Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight font-sans"
              >
                Engineering Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1c7a8c] via-[#2c9bb0] to-emerald-600">
                  Landmarks
                </span> Of Precision
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed font-sans"
              >
                We collaborate with product pioneers and high-growth enterprises to research, architect, and ship high-performance software. Powered by robust engineering, delivered with artisan craft.
              </motion.p>
            </div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-[11px] text-slate-500 border-l-2 border-[#1c7a8c]/50 pl-4 font-mono uppercase tracking-widest"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#1c7a8c]" /> ISO Security Aligned
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-[#1c7a8c]" /> Zero Tech-Debt Intent
              </span>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onOpenConsultation}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#1c7a8c] hover:bg-[#155a68] text-white px-8 py-4 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-[#1c7a8c]/10 active:scale-[0.98]"
              >
                <span>Initiate Free Roadmap Session</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigate('services')}
                className="flex items-center justify-center rounded-xl bg-white hover:bg-stone-100 text-slate-700 px-8 py-4 font-bold text-xs uppercase tracking-wider border border-stone-200 shadow-sm transition-all active:scale-[0.98]"
              >
                Explore Services Hub
              </button>
            </motion.div>
          </div>

          {/* Hero Right: Premium Tech Diagram Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-right-col"
          >
            {/* Visual bounding structure */}
            <div className="relative mx-auto max-w-[420px] lg:max-w-none aspect-square bg-white border border-stone-200 rounded-3xl p-5 overflow-hidden shadow-xl shadow-stone-200/50">
              
              {/* Fake Terminal Header */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4 select-none">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-slate-400 font-mono ml-2">homemade_degree_compiler.log</span>
                </div>
                <Terminal className="h-3.5 w-3.5 text-slate-400" />
              </div>

              {/* IDE/Log View */}
              <div className="space-y-3.5 font-mono text-[11px] text-slate-600 overflow-y-auto max-h-[300px] leading-relaxed select-text pr-2">
                <div>
                  <span className="text-purple-600">import</span> {'{'} <span className="text-teal-600">Engine, Architecture, Artistry</span> {'}'} <span className="text-purple-600">from</span> <span className="text-emerald-600">"homemade-degree"</span>;
                </div>
                <div>
                  <span className="text-slate-400 font-sans italic">// Initialize creative lifecycle</span> <br />
                  <span className="text-purple-600">const</span> <span className="text-slate-800">creativeSuite</span> = <span className="text-purple-600">new</span> <span className="text-teal-600">Engine</span>({'{'}
                  <div className="pl-4">
                    name: <span className="text-emerald-600">"Homemade Degree"</span>, <br />
                    status: <span className="text-emerald-600">"active"</span>, <br />
                    standard: <span className="text-amber-600">"enterprise"</span>, <br />
                    velocity: <span className="text-amber-600">100</span>
                  </div>
                  {'})'};
                </div>

                <div className="border-t border-stone-100 pt-2.5">
                  <span className="text-purple-600">await</span> creativeSuite.<span className="text-teal-600">compileSolution</span>({'{'}
                  <div className="pl-4">
                    target: <span className="text-emerald-600">"Client Success"</span>, <br />
                    securityLevel: <span className="text-emerald-600">"highest_iso"</span>, <br />
                    qualityGates: <span className="text-teal-600">['type_safe', 'pixel_perfect', 'low_latency']</span>
                  </div>
                  {'});'}
                </div>

                <div className="flex items-center gap-1.5 text-emerald-700 text-[10px] mt-2 border-t border-stone-100 pt-2.5 bg-emerald-50/50 p-2 rounded-xl">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
                  <span className="font-semibold">OUTPUT: 100% compiled. Zero critical vulnerabilities found.</span>
                </div>
              </div>

              {/* Graphical floating nodes */}
              <div className="absolute bottom-6 right-6 p-4 rounded-2xl border border-stone-200 bg-white/95 shadow-lg max-w-[170px] select-none" id="floating-spec-card">
                <div className="flex items-center gap-1.5 mb-1 text-[#1c7a8c]">
                  <Code className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">System State</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-tight">
                  High-availability containers active across 3 edge clusters.
                </p>
                <div className="mt-2 text-[9px] font-mono text-slate-400 text-right">
                  latency: 12ms
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
