import React, { useState } from 'react';
import { Magnetic } from './Magnetic';
import { useCursor } from '../context/CursorContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export const CTA = () => {
  const { setCursorVariant } = useCursor();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-32 relative z-10 overflow-hidden bg-theme-bg">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/2 left-1/4 w-[30rem] h-[30rem] bg-theme-coral/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-5xl md:text-[7rem] font-display font-medium text-white leading-[0.85] mb-8">
              Start Your <br/> <span className="text-theme-coral">Project</span>
            </h2>
            <p className="text-xl text-gray-400 font-sans max-w-md leading-relaxed">
              Ready to elevate your ride? Drop us a message and our design team will get back to you within 24 hours.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-12 bg-theme-dark/40 p-10 md:p-16 rounded-[3rem] backdrop-blur-md border border-white/5 relative overflow-hidden">
            <div className="relative group">
              <input type="text" required id="name" className="w-full bg-transparent border-b border-white/20 py-4 text-white font-display text-2xl focus:outline-none focus:border-theme-coral transition-colors peer placeholder-transparent" placeholder="Name" />
              <label htmlFor="name" className="absolute left-0 top-5 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-theme-coral peer-focus:text-xs peer-valid:-top-4 peer-valid:text-xs">Your Name</label>
            </div>
            
            <div className="relative group">
              <input type="email" required id="email" className="w-full bg-transparent border-b border-white/20 py-4 text-white font-display text-2xl focus:outline-none focus:border-theme-coral transition-colors peer placeholder-transparent" placeholder="Email" />
              <label htmlFor="email" className="absolute left-0 top-5 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-theme-coral peer-focus:text-xs peer-valid:-top-4 peer-valid:text-xs">Email Address</label>
            </div>

            <div className="relative group">
              <input type="text" required id="vehicle" className="w-full bg-transparent border-b border-white/20 py-4 text-white font-display text-2xl focus:outline-none focus:border-theme-coral transition-colors peer placeholder-transparent" placeholder="Vehicle" />
              <label htmlFor="vehicle" className="absolute left-0 top-5 text-gray-500 font-sans text-sm transition-all peer-focus:-top-4 peer-focus:text-theme-coral peer-focus:text-xs peer-valid:-top-4 peer-valid:text-xs">Vehicle Model</label>
            </div>

            <div className="mt-8 flex justify-between items-center">
              <Magnetic>
                <button 
                  type="submit"
                  onMouseEnter={() => setCursorVariant('link')}
                  onMouseLeave={() => setCursorVariant('default')}
                  className="w-36 h-36 md:w-40 md:h-40 rounded-full bg-theme-coral text-theme-bg font-bold font-sans uppercase tracking-widest text-sm hover:bg-white hover:text-theme-bg transition-colors duration-500 flex items-center justify-center relative overflow-hidden shadow-[0_0_30px_rgba(242,184,198,0.3)]"
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Check className="w-10 h-10" />
                      </motion.div>
                    ) : (
                      <motion.span
                        key="text"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                      >
                        Submit
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>
              <div className="text-gray-500 text-xs font-semibold tracking-widest uppercase text-right max-w-[120px] leading-relaxed">
                We respond within 24 hours
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
