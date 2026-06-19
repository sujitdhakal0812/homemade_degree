import React from 'react';
import { Target, Eye, GraduationCap, Compass, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      title: 'Artisan Engineering',
      desc: 'We write systems with homemade care and custom precision. Every database pipeline, API handshake, and hover animation is sculpted line by line.',
      icon: HeartPulse,
    },
    {
      title: 'Degree Professionalism',
      desc: 'Our staff are certified cloud, security, and full-stack software experts who adhere strictly to strict agile, ISO, and Clean Code parameters.',
      icon: GraduationCap,
    },
    {
      title: 'Continuous Navigation',
      desc: 'We map clear milestones. We don’t guess; we test, refine, measure loading performance, and provide continuous code deployments.',
      icon: Compass,
    },
  ];

  return (
    <section id="about" className="py-24 bg-white text-slate-800 relative border-b border-stone-200/60">
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] rounded-full bg-stone-100 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20" id="about-intro">
          
          {/* About Title & Background (Left) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>THE HOMEMADE DEGREE BIOGRAPHY</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans leading-tight">
              Bridging Handmade Artisan Care With <span className="text-[#1c7a8c]">Enterprise Integrity</span>
            </h2>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Founded on the belief that robust software systems could be crafted with the same focus, warmth, and meticulous care as a handmade masterpiece, <strong>Homemade Degree</strong> exists to architect flawless digital spaces.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              We look past mass-produced template workflows. Instead, our team of highly qualified engineers and creative UI researchers collaborate closely to deliver tailored cloud architectures, high-converting platforms, and smart machine ecosystems that secure real operational value for your business.
            </p>
          </div>

          {/* Mission & Vision Cards (Right) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6" id="mission-vision">
            
            {/* Mission Card */}
            <div className="p-8 rounded-3xl bg-stone-50 border border-stone-200/80 space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-3 bg-[#1c7a8c]/10 rounded-xl inline-block text-[#1c7a8c]">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-sans">Our Mission</h3>
              <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-sans text-slate-600">
                To hand-engineer clean, zero-compromise digital assets that empower ambitious brands to claim industry leadership, validating their investment via clinical system outputs.
              </p>
            </div>

            {/* Vision Card */}
            <div className="p-8 rounded-3xl bg-stone-50 border border-stone-200/80 space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-3 bg-[#1c7a8c]/10 rounded-xl inline-block text-[#1c7a8c]">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-sans">Our Vision</h3>
              <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-sans text-slate-600">
                To establish a global legacy where custom, artisan software is recognized as the ultimate metric of performance, durability, and customer satisfaction.
              </p>
            </div>

          </div>
        </div>

        {/* Why Us / Values Section */}
        <div className="border-t border-stone-100 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-xl sm:text-2xl font-bold font-sans text-slate-900">Why Leading Brands Choose Us</h3>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mt-1">Our Core Convictions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="values-grid">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-stone-55 bg-stone-50 hover:bg-white border border-stone-200/60 hover:border-[#1c7a8c]/20 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white rounded-xl text-[#1c7a8c] border border-stone-100 group-hover:scale-105 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-base font-bold text-slate-900 font-sans">{v.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">{v.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
