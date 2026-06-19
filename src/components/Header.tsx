import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: 'home' | 'services' | 'service-detail';
  onNavigate: (view: 'home' | 'services' | 'service-detail', serviceId?: string | null) => void;
  onAnchorNavigate: (hash: string) => void;
  onOpenConsultation: () => void;
}

export default function Header({ 
  currentView, 
  onNavigate, 
  onAnchorNavigate, 
  onOpenConsultation 
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Services Directory', view: 'services' as const },
    { label: 'About', hash: '#about' },
    { label: 'How We Work', hash: '#process' },
    { label: 'Portfolio', hash: '#portfolio' },
    { label: 'Technologies', hash: '#technologies' },
    { label: 'FAQ', hash: '#faq' },
  ];

  const handleItemClick = (item: { label: string; view?: 'home' | 'services' | 'service-detail'; hash?: string }) => {
    setIsMobileMenuOpen(false);
    if (item.view) {
      onNavigate(item.view);
    } else if (item.hash) {
      onAnchorNavigate(item.hash);
    }
  };

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-stone-200/80 shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => onNavigate('home')} 
              className="focus:outline-none flex items-center text-left" 
              aria-label="Homemade Degree Home"
            >
              <Logo size="md" />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Desktop Navigation">
              {menuItems.map((item) => {
                const isActive = item.view 
                  ? currentView === item.view 
                  : currentView === 'home';

                return (
                  <button
                    key={item.label}
                    onClick={() => handleItemClick(item)}
                    className={`font-sans text-xs font-semibold uppercase tracking-wider transition-colors relative group py-1.5 ${
                      isActive 
                        ? 'text-[#1c7a8c]' 
                        : 'text-slate-650 text-slate-605 text-slate-600 hover:text-[#1c7a8c]'
                    }`}
                  >
                    {item.label}
                    <span 
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#1c7a8c] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`} 
                    />
                  </button>
                );
              })}
            </nav>

            {/* CTA action / Mobile Trigger */}
            <div className="flex items-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="hidden sm:flex items-center gap-1.5 rounded-full bg-slate-900 hover:bg-[#1c7a8c] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-lg active:scale-95"
                id="header-cta"
              >
                <span>Book Calibration</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-stone-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle main menu"
                id="mobile-menu-trigger"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-slate-900 md:hidden"
              id="mobile-drawer-backdrop"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-xs z-35 bg-white border-l border-stone-200 p-6 pt-24 md:hidden flex flex-col justify-between"
              id="mobile-drawer"
            >
              <div className="space-y-6">
                <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
                  {menuItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleItemClick(item)}
                      className="text-left text-base font-bold text-slate-800 hover:text-[#1c7a8c] transition-colors py-2 border-b border-stone-100"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white py-3 font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[9px] text-slate-450 font-mono uppercase tracking-widest text-slate-400">
                  Homemade Degree
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
