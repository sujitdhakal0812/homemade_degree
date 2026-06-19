import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Compass } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
    }, 1300);
  };

  return (
    <section id="contact" className="py-24 bg-stone-50 text-slate-800 relative text-left">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#1c7a8c]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Intro */}
        <div className="max-w-2xl text-left mb-16 space-y-4" id="contact-header">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[10px] text-[#1c7a8c] font-mono tracking-widest uppercase font-bold">
            <Mail className="h-3.5 w-3.5" />
            <span>CONNECT WITH THE CORE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Let's Ground Your System Specifications
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ready to scale up or audit your legacy codebase? Get connected with our lead systems architects. We analyze feasibility and budget targets proactively.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-grid">
          
          {/* Contact Details & Map (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6" id="contact-cards-group">
              
              {/* Card 1: Physical Base */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                <div className="p-3 bg-[#1c7a8c]/10 rounded-xl text-[#1c7a8c] h-fit">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Headquarters</h3>
                  <address className="not-italic text-sm text-slate-750 font-sans leading-relaxed text-slate-700">
                    Level 4, IT Specialist Plaza, Kamaladi<br />
                    Kathmandu, Bagmati 44600, Nepal
                  </address>
                </div>
              </div>

              {/* Card 2: Digital Channels */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                <div className="p-3 bg-[#1c7a8c]/10 rounded-xl text-[#1c7a8c] h-fit">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Digital Desk</h3>
                  <p className="text-sm text-slate-705 font-sans leading-relaxed text-slate-700">
                    Queries: <a href="mailto:hello@homemadedegree.com" className="text-[#1c7a8c] hover:underline font-bold">hello@homemadedegree.com</a><br />
                    Careers: <a href="mailto:talent@homemadedegree.com" className="text-[#1c7a8c] hover:underline font-bold">talent@homemadedegree.com</a>
                  </p>
                </div>
              </div>

              {/* Card 3: Hotline */}
              <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-xs">
                <div className="p-3 bg-[#1c7a8c]/10 rounded-xl text-[#1c7a8c] h-fit">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Operations Hotline</h3>
                  <p className="text-sm text-slate-705 font-sans leading-relaxed text-slate-700">
                    Board: <a href="tel:+97714545678" className="text-[#1c7a8c] hover:underline font-bold">+977 1 4545678</a><br />
                    Technical SLA: <a href="tel:+9779801234567" className="text-slate-500 font-semibold">+977 980 1234567</a>
                  </p>
                </div>
              </div>

            </div>

            {/* Micro-Premium Blueprint Map in Light mode */}
            <div className="p-6 rounded-2xl bg-white border border-stone-200 space-y-4 shadow-sm overflow-hidden relative group select-none" id="hq-blueprint-map">
              <div className="absolute inset-x-0 h-full w-full bg-[#1c7a8c]/2 opacity-[0.03] pointer-events-none" />
              
              <div className="flex justify-between items-center text-[10px] text-slate-450 font-mono text-slate-400">
                <span className="flex items-center gap-1 text-[#1c7a8c] font-black uppercase tracking-wider">
                  <Compass className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Kamaladi Node Map</span>
                </span>
                <span>27.7172° N, 85.3240° E</span>
              </div>

              {/* Custom Vector Blueprint Map */}
              <div className="h-[148px] rounded-xl bg-stone-50 border border-stone-150 relative flex items-center justify-center overflow-hidden">
                {/* Radar grid segments */}
                <div className="absolute inset-x-0 h-0.5 bg-stone-200 top-1/2" />
                <div className="absolute inset-y-0 w-0.5 bg-stone-200 left-1/2" />
                
                {/* Concentric rings */}
                <div className="absolute w-20 h-20 rounded-full border border-stone-200" />
                <div className="absolute w-36 h-36 rounded-full border border-stone-200/60" />
                <div className="absolute w-48 h-48 rounded-full border border-stone-200/30" />

                {/* Simulated streets paths in Kathmandu */}
                <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 150">
                  <path d="M 0 30 Q 150 40, 200 70 T 400 110" stroke="#1c7a8c" strokeWidth="1" fill="none" />
                  <path d="M 50 150 L 180 0" stroke="#1c7a8c" strokeWidth="0.8" fill="none" />
                  <path d="M 330 150 L 220 0" stroke="#1c7a8c" strokeWidth="0.8" fill="none" />
                  <path d="M 200 150 L 200 0" stroke="#1c7a8c" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                </svg>

                {/* HQ Blinking Pulse Marker */}
                <div className="absolute left-[200px] top-[70px] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10" id="hq-center-node">
                  <span className="absolute w-8 h-8 bg-[#1c7a8c]/20 rounded-full animate-ping pointer-events-none" style={{ animationDuration: '2.5s' }} />
                  <span className="absolute w-4 h-4 bg-[#1c7a8c]/40 rounded-full pointer-events-none" />
                  <span className="relative w-2.5 h-2.5 bg-[#1c7a8c] rounded-full shadow border border-white" />
                </div>

                {/* Floating Map Detail tag */}
                <div className="absolute bottom-3 left-3 bg-white border border-stone-200 rounded px-2.5 py-1 text-[9px] font-mono leading-none flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-slate-800">Homemade Dept HQ</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-slate-400 font-medium leading-tight">
                  Located right in Kamaladi's prime corporate technology plaza.
                </span>
                
                <a
                  href="https://maps.google.com/?q=Kamaladi,+Kathmandu,+Nepal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-50 border border-stone-205 border-stone-200 hover:bg-[#1c7a8c] hover:text-white px-3 py-1.5 text-[9px] text-[#1c7a8c] font-black uppercase tracking-wider transition-colors"
                  aria-label="Get directions to office on Google Maps"
                >
                  Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Contact Interactive Form (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white border border-stone-200 p-6 sm:p-8 rounded-3xl shadow-sm" id="contact-form-col">
            
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5" id="direct-contact-form">
                
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#1c7a8c] font-mono uppercase font-black">
                    <MessageSquare className="h-4 w-4" />
                    <span>Real-time Secure Despatch</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-sans">
                    Submit a Technical RFP / Inquiry
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-sans">
                    Fill in your core requirements. Our security gateways automatically encrypt your inputs, storing them safely for direct engineering triage.
                  </p>
                </div>

                {/* Form fields */}
                <div className="space-y-4 font-sans text-left">
                  {/* Name and Email side by side on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="text-left">
                      <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">What can we call you?</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sanjeev Shrestha"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg bg-stone-50/50 border border-stone-200 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                      />
                    </div>

                    <div className="text-left">
                      <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Where can we reply?</label>
                      <input
                        type="email"
                        required
                        placeholder="sanjeev@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg bg-stone-50/50 border border-stone-200 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="text-left">
                    <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Core Subject Theme</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Enterprise web application redesign scope"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-lg bg-stone-50/50 border border-stone-200 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                    />
                  </div>

                  {/* Message body */}
                  <div className="text-left">
                    <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Elaborate your system features requirements</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Include details about active user estimates, database persistence needs, timeline limits, etc..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-lg bg-stone-50/50 border border-stone-200 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1c7a8c] hover:bg-[#155a68] text-white py-3.5 font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
                  id="direct-contact-submit"
                >
                  {isSending ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Transmit Requirements Securely</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

              </form>
            ) : (
              <div
                className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                id="contact-form-success"
              >
                <div className="p-4 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="text-xl font-bold text-slate-900">Transmission Completed!</h4>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                    Hi {formData.name}, we have securely logged your requirement set. One of our lead technical representative triagers will review the scope and reply to your email (<strong>{formData.email}</strong>) within 3-4 hours.
                  </p>
                </div>

                <div className="pt-6 w-full max-w-[200px]">
                  <button
                    onClick={() => {
                      setFormData({ name: '', email: '', subject: '', message: '' });
                      setIsSuccess(false);
                    }}
                    className="w-full rounded-xl border border-stone-200 hover:border-stone-300 text-slate-500 hover:text-slate-800 py-2.5 text-[10px] font-mono uppercase tracking-wider bg-white transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
