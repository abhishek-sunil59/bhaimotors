import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCursor } from '../context/CursorContext';
import { Star } from 'lucide-react';

const reviews = [
  { name: 'Rahul V.', text: 'The attention to detail is unparalleled. My completely transformed Fortuner turns heads everywhere.', role: 'Fortuner Owner' },
  { name: 'Sneha R.', text: 'Bhai Motors didn’t just upgrade my car, they redefined it. The bespoke lighting is a masterpiece.', role: 'Innova Crysta Owner' },
  { name: 'Karthik S.', text: 'From consultation to delivery, the experience was premium. The body kit looks amazing.', role: 'Honda Amaze Owner' },
  { name: 'Arun M.', text: 'The off-road modifications they installed are flawless. Incredible craftsmanship.', role: 'Mahindra Thar Owner' },
  { name: 'Deepak K.', text: 'Exceeded all expectations. The interior refinement on my Polo is breathtaking.', role: 'VW Polo GT Owner' }
];

export const Testimonials = () => {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);
  const { setCursorVariant, setCursorText } = useCursor();

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  return (
    <section id="reviews" className="py-32 bg-theme-bg overflow-hidden relative z-10 border-t border-white/5"
      onMouseEnter={() => { setCursorVariant('project'); setCursorText('Drag'); }}
      onMouseLeave={() => { setCursorVariant('default'); setCursorText(''); }}
    >
      <div className="container mx-auto px-6 mb-16">
        <div className="text-theme-coral text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-6">Testimonials</div>
        <h2 className="text-4xl md:text-6xl font-display font-medium text-white">Client Stories</h2>
      </div>

      <motion.div ref={carousel} className="w-full relative px-6 md:px-24 cursor-grab active:cursor-grabbing overflow-hidden">
        <motion.div 
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          whileTap={{ cursor: "grabbing" }}
          className="flex gap-8 w-max"
        >
          {reviews.map((review, i) => (
            <motion.div key={i} className="w-[350px] md:w-[500px] p-10 md:p-14 bg-theme-dark rounded-3xl border border-white/5 select-none hover:border-theme-coral/30 transition-colors duration-300 flex flex-col pointer-events-none">
              <div className="flex text-white/30 mb-8">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-transparent" />)}
              </div>
              <p className="text-xl md:text-3xl text-white font-display font-medium mb-12 leading-[1.4] flex-grow">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-theme-coral/20 flex items-center justify-center text-theme-coral font-bold font-display text-xl border border-theme-coral/30 shrink-0">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-wide text-lg">{review.name}</h4>
                  <p className="text-sm text-gray-500 font-medium tracking-wider uppercase">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
