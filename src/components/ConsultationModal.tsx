import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, ChevronRight, MessageSquare, Briefcase, Mail, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'custom-software',
    budget: '$5,000 - $10,000',
    details: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      service: 'custom-software',
      budget: '$5,000 - $10,000',
      details: '',
    });
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900 backdrop-blur-sm"
            id="backdrop"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-stone-200 p-6 shadow-2xl md:p-8"
            id="modal-card"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-stone-100 hover:text-slate-800 transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5" id="consultation-form">
                <div className="space-y-1.5 text-left">
                  <div className="flex items-center gap-2 text-[#1c7a8c] font-black text-xs tracking-wider uppercase font-mono">
                    <Calendar className="h-4 w-4" />
                    <span>Direct Action Booking</span>
                  </div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 font-sans">
                    Book a Free Consultation
                  </h3>
                  <p className="text-sm text-slate-650 leading-relaxed font-sans text-slate-650">
                    Map out your solution architecture with one of our principal systems architects. High-level roadmap, zero obligations.
                  </p>
                </div>

                {/* Form fields */}
                <div className="space-y-4 font-sans text-left">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Your Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sanjeev Adhikari"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg bg-stone-50 border border-stone-200 pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Business Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="e.g. sanjeev@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg bg-stone-50 border border-stone-200 pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                      />
                    </div>
                  </div>

                  {/* Multi Rows for service & budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Desired Service</label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-lg bg-stone-50 border border-stone-200 pl-9 pr-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                        >
                          <option value="custom-software">Custom Software</option>
                          <option value="web-dev">Web Development</option>
                          <option value="mobile-dev">Mobile Apps</option>
                          <option value="ui-ux">UI/UX Design</option>
                          <option value="cloud-solutions">Cloud Setup</option>
                          <option value="ai-automation">AI & Agents</option>
                          <option value="it-consulting">IT Strategy</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Target Budget Scope</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full rounded-lg bg-stone-50 border border-stone-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all"
                      >
                        <option value="< $5,000">Below $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                        <option value="$25,000+">$25,000 or Above</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Briefly outline your core intent</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                      <textarea
                        rows={3}
                        required
                        placeholder="Tell us what you are trying to build..."
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        className="w-full rounded-lg bg-stone-50 border border-stone-200 pl-9 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1c7a8c]/20 focus:border-[#1c7a8c] transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#1c7a8c] hover:bg-[#155a68] text-white py-3.5 font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Secure Consultation Slot</span>
                      <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div
                className="flex flex-col items-center text-center py-8 space-y-4"
                id="modal-success"
              >
                <div className="rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 p-4">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <div className="space-y-1.5 font-sans text-center">
                  <h4 className="text-xl font-bold text-slate-900">Consultation Scope Logged!</h4>
                  <p className="text-sm text-slate-650 max-w-xs mx-auto">
                    Thank you {formData.name}. We have dispatched a security summary of your request. One of our lead architects will reach out to you within 4 hours.
                  </p>
                </div>
                <div className="flex flex-col gap-2 w-full pt-4 font-sans">
                  <button
                    onClick={onClose}
                    className="w-full rounded-xl bg-[#1c7a8c] hover:bg-[#155a68] text-white py-3 font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
                  >
                    Close Window
                  </button>
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold text-[#1c7a8c] hover:underline transition-colors py-1"
                  >
                    Submit another response
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
