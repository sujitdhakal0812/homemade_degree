import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/websiteData';
import { Project } from '../types';
import { ExternalLink, Check, Folder, ChevronRight, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Derive categories dynamically from data
  const categories = ['all', 'hospitality', 'edtech', 'agritech'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'hospitality') {
      return project.id === 'restaurant-os' || project.id === 'sajilo-stay';
    }
    if (activeCategory === 'edtech') {
      return project.id === 'vidya-lms';
    }
    if (activeCategory === 'agritech') {
      return project.id === 'kheti-analytics';
    }
    return true;
  });

  return (
    <section id="portfolio" className="py-24 bg-white text-slate-850 relative border-b border-stone-200/60">
      <div className="absolute top-1/3 left-1/4 w-[280px] h-[280px] rounded-full bg-stone-100 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6" id="portfolio-header">
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
              <Folder className="h-3.5 w-3.5" />
              <span>THE ARCHITECTURAL SHOWCASE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans leading-none">
              Systems We Shipped Recently
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore dynamic software ecosystems crafted with care and running 24/7. Each represents full production cycles from scoping to SLA scaling.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 md:self-end" id="portfolio-filters" role="tablist" aria-label="Project classifications">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                role="tab"
                aria-selected={activeCategory === cat}
                className={`px-4 py-2 text-[10px] font-mono font-bold uppercase rounded-lg border transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1c7a8c] text-white border-[#1c7a8c] shadow-sm'
                    : 'bg-stone-50 text-slate-500 border-stone-200 hover:text-slate-950 hover:bg-stone-100'
                }`}
              >
                {cat === 'all' ? 'All Systems' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="portfolio-grid">
          {filteredProjects.map((project, index) => {
            const isFlagship = project.id === 'restaurant-os';
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer rounded-3xl bg-stone-50 border border-stone-200 hover:border-[#1c7a8c]/40 hover:bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-200/50 ${
                  isFlagship ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12 gap-0' : ''
                }`}
                id={`project-card-${project.id}`}
              >
                {/* Visual Image Block */}
                <div
                  className={`relative overflow-hidden aspect-video bg-stone-100 shrink-0 ${
                    isFlagship ? 'md:col-span-6 md:h-full md:aspect-auto' : ''
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} dashboard visualization`}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category pill overlays */}
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1c7a8c] border border-stone-200 text-[9px] font-mono uppercase tracking-widest font-black px-3 py-1.5 rounded-full shadow-sm">
                    {project.category}
                  </span>
                </div>

                {/* Information Block */}
                <div className={`p-8 flex flex-col justify-between ${isFlagship ? 'md:col-span-6' : ''}`}>
                  <div className="space-y-4">
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-1.5 text-[10px] text-[#1c7a8c] font-mono uppercase font-bold tracking-wider">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Case Study Analysis</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold font-sans text-slate-900 group-hover:text-[#1c7a8c] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans text-left">
                      {project.description}
                    </p>

                    {/* Tech Badges inline */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span key={tech} className="bg-white px-2.5 py-1 border border-stone-200/80 text-[9px] text-slate-500 font-mono rounded-md shadow-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-stone-100 mt-6 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1c7a8c] group-hover:text-teal-700 transition-colors flex items-center gap-1">
                      <span>Explore Core Metrics</span>
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest">
                      HOMEMADE DEPT
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Case Study Details Dialog Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900"
              id="case-study-backdrop"
            />

            {/* Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white border border-stone-200 p-6 md:p-8 shadow-2xl flex flex-col max-h-[90vh]"
              id="case-study-overlay"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-stone-100 hover:text-slate-800 transition-colors z-10"
                aria-label="Close case study dialog"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-y-auto space-y-6 pr-2 pt-2 text-left">
                
                {/* Header & Category */}
                <div className="space-y-1 text-left">
                  <span className="text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-extrabold block">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans mr-8 leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Banner Image */}
                <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-stone-200">
                  <img
                    src={selectedProject.imageUrl}
                    alt={`${selectedProject.title} hero asset`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                </div>

                {/* Deep description & details */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Description text */}
                  <div className="md:col-span-12 lg:col-span-7 space-y-4">
                    <h4 className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest">
                      SYSTEM DESCRIPTION
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-sans">
                      {selectedProject.longDescription}
                    </p>

                    <div className="space-y-2">
                      <h4 className="text-[9px] font-bold text-slate-400 font-mono uppercase tracking-widest">
                        INTEGRATED TECH STACKS
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techStack.map((tech) => (
                          <span key={tech} className="bg-stone-50 px-2.5 py-1 border border-stone-200/80 text-[10px] text-slate-600 font-mono rounded-md shadow-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Core achievements metrics list */}
                  <div className="md:col-span-12 lg:col-span-5 p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4 shrink-0 h-fit">
                    <h4 className="text-[9px] font-black text-[#1c7a8c] font-mono uppercase tracking-wider">
                      CRAFTED ACHIEVEMENTS
                    </h4>
                    <ul className="space-y-4">
                      {selectedProject.achievements.map((ach, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <Check className="h-4 w-4 text-[#1c7a8c] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                            {ach}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
