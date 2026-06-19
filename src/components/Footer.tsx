import React from 'react';
import Logo from './Logo';
import { Github, Linkedin, Twitter, Dribbble, ArrowUp, CalendarRange } from 'lucide-react';

interface FooterProps {
  onAnchorNavigate: (hash: string) => void;
  onNavigate: (view: 'home' | 'services' | 'service-detail') => void;
  onOpenConsultation: () => void;
}

export default function Footer({ onAnchorNavigate, onNavigate, onOpenConsultation }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesLinks = [
    { label: 'Custom Software', id: 'custom-software' },
    { label: 'Web Systems', id: 'web-dev' },
    { label: 'Mobile Apps', id: 'mobile-dev' },
    { label: 'UI/UX Prototypes', id: 'ui-ux' },
    { label: 'Cloud Clusters', id: 'cloud-solutions' },
    { label: 'Neural AI Nodes', id: 'ai-automation' },
  ];

  const quickLinks = [
    { label: 'About History', hash: '#about' },
    { label: 'Agile Pipeline', hash: '#process' },
    { label: 'Case Studies', hash: '#portfolio' },
    { label: 'Tool Stacks', hash: '#technologies' },
    { label: 'FAQ Accordion', hash: '#faq' },
    { label: 'Secure RFP Desk', hash: '#contact' },
  ];

  return (
    <footer className="bg-white border-t border-stone-200 text-slate-800 pt-20 pb-10 relative overflow-hidden" id="site-footer">
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-stone-50 rounded-tl-[300px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Upper Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-stone-200">
          
          {/* Brand Bio (5 Cols) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <button onClick={() => onNavigate('home')} className="focus:outline-none flex items-center text-left">
              <Logo size="lg" />
            </button>
            <p className="text-slate-550 text-slate-600 text-xs sm:text-sm leading-relaxed max-w-sm font-sans">
              Homemade Degree is an elite custom product engineering firm. We design robust schemas, write clean, type-safe code bases, and deploy responsive software systems built specifically to scale up.
            </p>
            {/* Social channels */}
            <div className="flex gap-3 text-slate-400 hover:text-slate-800" id="social-channels">
              <a href="https://github.com/homemadedegree" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-stone-50 rounded-xl border border-stone-200 hover:bg-stone-100 hover:text-[#1c7a8c] hover:border-[#1c7a8c]/35 transition-all" aria-label="Homemade Degree corporate GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com/company/homemadedegree" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-stone-50 rounded-xl border border-stone-200 hover:bg-stone-100 hover:text-[#1c7a8c] hover:border-[#1c7a8c]/35 transition-all" aria-label="Homemade Degree corporate LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://twitter.com/homemadedegree" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-stone-50 rounded-xl border border-stone-200 hover:bg-stone-100 hover:text-[#1c7a8c] hover:border-[#1c7a8c]/35 transition-all" aria-label="Homemade Degree corporate Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://dribbble.com/homemadedegree" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-stone-50 rounded-xl border border-stone-200 hover:bg-stone-100 hover:text-[#1c7a8c] hover:border-[#1c7a8c]/35 transition-all" aria-label="Homemade Degree corporate Dribbble design">
                <Dribbble className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quick Links (2 Cols value equivalent) */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-[#1c7a8c] font-mono uppercase tracking-widest">Company</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => onAnchorNavigate(link.hash)}
                      className="text-xs sm:text-sm text-slate-500 hover:text-[#1c7a8c] transition-colors font-sans font-medium text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links (2.5 Cols value equivalent) */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-[#1c7a8c] font-mono uppercase tracking-widest">Architectures</h3>
              <ul className="space-y-3">
                {servicesLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => onNavigate('services')}
                      className="text-xs sm:text-sm text-slate-500 hover:text-[#1c7a8c] transition-colors font-sans font-medium text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consultation Fast CTA */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold text-[#1c7a8c] font-mono tracking-widest uppercase">Consultations</h3>
              <p className="text-xs text-slate-550 leading-relaxed font-sans text-slate-500">
                Schedule direct slot options with principal systems architects to map custom requirements.
              </p>
              <button
                onClick={onOpenConsultation}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-stone-50 hover:bg-[#1c7a8c] border border-stone-200 hover:border-[#1c7a8c] text-slate-700 hover:text-white py-3 px-3 text-[10px] font-mono uppercase tracking-wider font-bold transition-all shadow-xs active:scale-[0.98]"
                id="footer-fast-cta"
              >
                <CalendarRange className="h-4 w-4 shrink-0" />
                <span>Schedule Direct Sync</span>
              </button>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono" id="footer-bottom-bar">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-semibold text-slate-600">© 2026 Homemade Degree. All rights engineered.</p>
            <p className="text-[10px] text-slate-450 text-slate-400">IT Services & Technology Solutions Co. Kamaladi, Kathmandu, Nepal</p>
          </div>
          
          <div className="flex items-center gap-6">
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 hover:text-[#1c7a8c] transition-colors focus:outline-none py-1 group"
              aria-label="Back to top of the page"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
