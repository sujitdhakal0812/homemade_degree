import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Technologies from './components/Technologies';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import { SERVICES_DATA } from './data/websiteData';
import { Service } from './types';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'services' | 'service-detail'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Restore scroll on page/view transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, selectedServiceId]);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  const handleNavigate = (view: 'home' | 'services' | 'service-detail', serviceId: string | null = null) => {
    setCurrentView(view);
    if (serviceId) {
      setSelectedServiceId(serviceId);
    } else if (view !== 'service-detail') {
      setSelectedServiceId(null);
    }
  };

  // Helper code to handle anchor scroll when navigating from subpages back to home
  const handleAnchorNavigate = (hash: string) => {
    setCurrentView('home');
    setSelectedServiceId(null);
    setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const activeService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  const renderIcon = (iconName: string, className = 'h-6 w-6 text-[#1c7a8c]') => {
    const IconComponent = (Icons as any)[iconName] || Icons.Cpu;
    return <IconComponent className={className} />;
  };

  return (
    <div className="bg-stone-50 min-h-screen text-slate-800 selection:bg-[#1c7a8c]/10 selection:text-[#1c7a8c] antialiased overflow-x-hidden">
      {/* Structural Skip Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#1c7a8c] text-white px-4 py-2 rounded-lg font-semibold z-50 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
      >
        Skip to primary content
      </a>

      {/* Floating Header */}
      <Header 
        currentView={currentView}
        onNavigate={handleNavigate} 
        onAnchorNavigate={handleAnchorNavigate}
        onOpenConsultation={handleOpenConsultation} 
      />

      {/* Primary Rendering Switcher */}
      <main id="main-content">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Section: Hero */}
              <Hero onOpenConsultation={handleOpenConsultation} onNavigate={handleNavigate} />

              {/* Section: Statistics */}
              <Stats />

              {/* Section: Services Teaser (Previews core areas to guide navigation to next pages) */}
              <section className="py-24 bg-white border-b border-stone-200/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
                  <div className="max-w-3xl mx-auto space-y-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3.py-1 px-4 py-1 text-xs text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
                      SPECIALIZED REPERTOIRE
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
                      Our Fields of Digital Excellence
                    </h2>
                    <p className="text-slate-600 sm:text-lg">
                      We conceptualize, engineer, and support secure digital architectures with handmade care. Select a core sector to analyze deliverables and diagnostics on dedicated pages.
                    </p>
                  </div>

                  {/* Teaser Cards (Showing 3 primary categories) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SERVICES_DATA.slice(0, 3).map((service) => (
                      <div 
                        key={service.id}
                        className="group p-8 rounded-2xl bg-stone-50 border border-stone-200/80 hover:border-[#1c7a8c]/40 transition-all duration-300 flex flex-col justify-between text-left hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-200/50"
                      >
                        <div className="space-y-4">
                          <div className="inline-flex p-3 rounded-xl bg-white border border-stone-200/60 text-[#1c7a8c] group-hover:scale-105 transition-transform duration-300">
                            {renderIcon(service.iconName, 'h-6 w-6')}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 font-sans group-hover:text-[#1c7a8c] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed min-h-[60px]">
                            {service.description.slice(0, 115)}...
                          </p>
                          <ul className="space-y-2 pt-2 border-t border-stone-200/80">
                            {service.features.slice(0, 2).map((feat, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                                <Icons.Check className="h-3 w-3 text-[#1c7a8c]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-6">
                          <button
                            onClick={() => handleNavigate('service-detail', service.id)}
                            className="text-xs font-bold text-[#1c7a8c] hover:text-[#155a68] transition-colors flex items-center gap-1"
                          >
                            <span>Open Detailed Page</span>
                            <Icons.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => handleNavigate('services')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1c7a8c] hover:bg-[#155a68] text-white font-semibold text-sm transition-all shadow-md shadow-[#1c7a8c]/10 hover:shadow-lg hover:shadow-[#1c7a8c]/20"
                    >
                      <span>Explore Our Complete Services Catalog</span>
                      <Icons.ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Section: About corporate history */}
              <About />

              {/* Section: Process step workflow timeline */}
              <Process />

              {/* Section: Portfolio */}
              <Portfolio />

              {/* Section: Testimonials reviews */}
              <Testimonials />

              {/* Section: Technologies stack */}
              <Technologies />

              {/* Section: FAQ Accordion */}
              <FAQ />

              {/* Section: Contact RFP Forms */}
              <Contact />
            </motion.div>
          )}

          {currentView === 'services' && (
            <motion.div
              key="services-hub"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="py-24 bg-stone-50"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Link & Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-stone-200 pb-8">
                  <div className="space-y-4">
                    <button
                      onClick={() => handleNavigate('home')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#1c7a8c] font-mono transition-colors group mb-2"
                    >
                      <Icons.ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                      <span>RETURN TO HOME</span>
                    </button>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
                      Our Engineering Solutions Catalog
                    </h1>
                    <p className="text-slate-600 sm:text-lg max-w-2xl">
                      A complete, structured matrix of our custom software specializations, core cloud deliverables, and AI integrations. Engineered for performance, documented with ultimate clarity.
                    </p>
                  </div>

                  <button
                    onClick={handleOpenConsultation}
                    className="inline-flex items-center gap-1.5 self-start md:self-center px-5 py-3 rounded-xl bg-[#1c7a8c] hover:bg-[#155a68] text-white text-sm font-semibold transition-all hover:shadow-lg hover:shadow-[#1c7a8c]/20"
                  >
                    <span>Request Integration Plan</span>
                    <Icons.ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Live component renders all 6 services fully */}
                <Services onOpenConsultation={handleOpenConsultation} onNavigate={handleNavigate} />

                {/* Additional Trust section inside next-page */}
                <div className="mt-20 p-8 rounded-2xl bg-white border border-stone-200 flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="space-y-2 max-w-xl">
                    <h3 className="text-xl font-bold font-sans text-slate-900">
                      Need a custom architecture scope or tailored tech evaluation?
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-sans">
                      Our certified engineers will write a dedicated blueprint analyzing microservice specifications, estimated resource models, and secure migration roadmaps for your team.
                    </p>
                  </div>
                  <button
                    onClick={handleOpenConsultation}
                    className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors shrink-0"
                  >
                    Request Technical Diagnostics
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'service-detail' && (
            <motion.div
              key="service-detail"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.3 }}
              className="py-24 bg-stone-50"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back navigation */}
                <div className="mb-8 flex flex-wrap items-center gap-4 text-xs font-bold font-mono text-slate-500">
                  <button
                    onClick={() => handleNavigate('home')}
                    className="hover:text-[#1c7a8c] transition-colors"
                  >
                    HOME
                  </button>
                  <Icons.ChevronRight className="h-3.5 w-3.5 text-stone-300" />
                  <button
                    onClick={() => handleNavigate('services')}
                    className="hover:text-[#1c7a8c] transition-colors"
                  >
                    SERVICES
                  </button>
                  <Icons.ChevronRight className="h-3.5 w-3.5 text-stone-300" />
                  <span className="text-[#1c7a8c] uppercase">{activeService.title}</span>
                </div>

                {/* Main detail page layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  {/* Left Column: Extensive Content */}
                  <div className="lg:col-span-8 space-y-10">
                    <div className="space-y-4">
                      {/* Icon */}
                      <div className="inline-flex p-4 rounded-2xl bg-[#1c7a8c]/10 border border-[#1c7a8c]/20 text-[#1c7a8c]">
                        {renderIcon(activeService.iconName, 'h-10 w-10')}
                      </div>
                      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans leading-none">
                        {activeService.title}
                      </h1>
                      <p className="text-lg text-slate-650 sm:text-xl font-sans text-slate-600 leading-relaxed font-light">
                        {activeService.description}
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-white border border-stone-200/80 space-y-6">
                      <h3 className="text-lg font-bold font-sans text-slate-900 flex items-center gap-2">
                        <Icons.BadgeCheck className="h-5 w-5 text-[#1c7a8c]" />
                        <span>Core Deliverables & Specifications</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeService.features.map((feat, index) => (
                          <div 
                            key={index}
                            className="p-4 rounded-xl bg-stone-50 border border-stone-100 flex items-start gap-3 hover:bg-stone-55 transition-colors"
                          >
                            <Icons.CheckCircle2 className="h-5 w-5 text-[#1c7a8c] shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-slate-700 font-sans font-medium">
                              {feat}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Extended Technical Process Info */}
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold font-sans text-slate-900">
                        Operational Engineering Standards
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed font-sans">
                        At Homemade Degree, our delivery framework goes beyond writing simple modular files. For every service we build, we deploy a rigorous sequence of quality gates. This includes establishing TypeScript strict checks, writing clean database contracts using optimized queries, mapping comprehensive unit test scenarios, and running automated container builds.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-xs">
                        <div className="p-4 rounded-lg border border-stone-200/60 bg-white space-y-1">
                          <span className="font-bold text-slate-900 block">Strict Type Safety</span>
                          <span className="text-slate-500">Every endpoint and object typed in pristine TS contracts to block logical bugs.</span>
                        </div>
                        <div className="p-4 rounded-lg border border-stone-200/60 bg-white space-y-1">
                          <span className="font-bold text-slate-900 block">Edge Orchestration</span>
                          <span className="text-slate-500">Fast static asset delivery alongside container-deployed microservices.</span>
                        </div>
                        <div className="p-4 rounded-lg border border-stone-200/60 bg-white space-y-1">
                          <span className="font-bold text-slate-900 block">Persistent SLA Health</span>
                          <span className="text-slate-500">24/7 endpoint logs, security auditing, and dynamic package status checks.</span>
                        </div>
                      </div>
                    </div>

                    {/* Back button */}
                    <div className="pt-6 border-t border-stone-200 flex items-center justify-between">
                      <button
                        onClick={() => handleNavigate('services')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#1c7a8c] font-mono transition-colors"
                      >
                        <Icons.ArrowLeft className="h-4 w-4" />
                        <span>RETURN TO DIRECTORY</span>
                      </button>
                      <button
                        onClick={() => handleNavigate('home')}
                        className="text-xs font-semibold text-slate-400 hover:text-slate-600 font-sans transition-colors"
                      >
                        Return to Homepage
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Dynamic Inquiry Widget */}
                  <div className="lg:col-span-4 space-y-8">
                    {/* Instant Action sidebar card */}
                    <div className="p-6 md:p-8 rounded-2xl bg-[#1c7a8c]/5 border border-[#1c7a8c]/10 text-slate-800 space-y-6">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold font-mono tracking-widest text-[#1c7a8c] uppercase block">
                          SERVICE ADVISORY
                        </span>
                        <h3 className="text-lg font-bold font-sans text-slate-900">
                          Initiate Technical Roadmap
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          Let our expert consultants inspect your workflow requirements, existing architecture constraints, and construct a detailed 24-month roadmap with estimated milestones.
                        </p>
                      </div>

                      <div className="space-y-4 pt-2">
                        <button
                          onClick={handleOpenConsultation}
                          className="w-full text-center py-3 rounded-lg bg-[#1c7a8c] hover:bg-[#155a68] text-white font-semibold text-xs transition-colors shadow-md shadow-[#1c7a8c]/10"
                        >
                          Book Interactive Consultation
                        </button>
                        <button
                          onClick={() => handleAnchorNavigate('#contact')}
                          className="w-full text-center py-3 rounded-lg bg-white hover:bg-stone-50 border border-stone-200 text-slate-700 font-semibold text-xs transition-colors"
                        >
                          Submit RFP Form Directly
                        </button>
                      </div>

                      <div className="pt-4 border-t border-stone-200/80 text-[10px] text-slate-500 font-mono text-center">
                        ESTIMATED BLUEPRINT TURNAROUND: 48h
                      </div>
                    </div>

                    {/* Other services quick list */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-slate-500 font-mono uppercase tracking-widest pl-1">
                        OTHER DEPARTMENTS
                      </h4>
                      <div className="space-y-3">
                        {SERVICES_DATA.filter(s => s.id !== selectedServiceId).slice(0, 4).map(service => (
                          <button
                            key={service.id}
                            onClick={() => handleNavigate('service-detail', service.id)}
                            className="w-full text-left p-4 rounded-xl bg-white border border-stone-200 hover:border-[#1c7a8c]/40 hover:bg-stone-50/40 transition-all duration-300 flex items-center justify-between group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-stone-50 rounded-lg text-slate-500 group-hover:text-[#1c7a8c] transition-colors border border-stone-100">
                                {renderIcon(service.iconName, 'h-4 w-4')}
                              </div>
                              <span className="text-xs font-bold text-slate-800 font-sans group-hover:text-slate-900">
                                {service.title}
                              </span>
                            </div>
                            <Icons.ArrowRight className="h-3.5 w-3.5 text-stone-300 transition-transform group-hover:translate-x-1" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Section 12: Footer links index */}
      <Footer 
        onAnchorNavigate={handleAnchorNavigate} 
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation} 
      />

      {/* Shared Modals */}
      <ConsultationModal isOpen={isConsultationOpen} onClose={handleCloseConsultation} />
    </div>
  );
}
