import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let interval: number;
    if (progress < 100) {
      interval = window.setInterval(() => {
        setProgress((prev) => Math.min(prev + Math.floor(Math.random() * 15) + 5, 100));
      }, 150);
    } else {
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(onComplete, 800); // Wait for exit animation
      }, 500);
    }
    return () => clearInterval(interval);
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[200] bg-theme-bg flex flex-col items-center justify-center text-white"
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex flex-col items-center overflow-hidden">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-7xl font-display font-black tracking-tighter"
            >
              BHAI <span className="text-theme-coral">MOTORS</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
