import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCursor } from '../context/CursorContext';
import { AnimatePresence, motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: 'Fortuner Legender', category: 'Exterior Styling', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/2015_Toyota_Fortuner_%28New_Zealand%29.jpg/960px-2015_Toyota_Fortuner_%28New_Zealand%29.jpg' },
  { id: 2, title: 'Innova Premium', category: 'Advanced Lighting', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Toyota_Innova_Zenix_2.0_V_%28III%29_%E2%80%93_f_22032025.jpg/960px-Toyota_Innova_Zenix_2.0_V_%28III%29_%E2%80%93_f_22032025.jpg' },
  { id: 3, title: 'Amaze Type-R', category: 'Performance Tuning', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Honda_Amaze_front_view_%28cropped%29.jpg/960px-Honda_Amaze_front_view_%28cropped%29.jpg' },
  { id: 4, title: 'Audi RS6 Avant', category: 'Interior Refinement', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2021_Audi_RS6_Avant_in_Nardo_Gray%2C_front_right.jpg/960px-2021_Audi_RS6_Avant_in_Nardo_Gray%2C_front_right.jpg' },
];

export const Portfolio = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { setCursorVariant, setCursorText } = useCursor();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Exterior Styling', 'Advanced Lighting', 'Performance Tuning'];
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Just keep the ScrollTrigger refresh, or keep the context empty if no other animations
    }, containerRef);
    
    setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section ref={containerRef} id="work" className="py-32 bg-theme-bg relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="text-theme-coral text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-6">Selected Work</div>
            <h2 className="text-4xl md:text-6xl font-display font-medium text-white">Our Signature Builds</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                onMouseEnter={() => setCursorVariant('link')}
                onMouseLeave={() => setCursorVariant('default')}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${filter === c ? 'bg-white text-theme-bg' : 'bg-theme-dark text-white hover:bg-white/10 border border-white/5'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                key={project.id}
                className="portfolio-card group relative overflow-hidden rounded-2xl bg-theme-dark cursor-pointer"
                onMouseEnter={() => { setCursorVariant('project'); setCursorText('View'); }}
                onMouseLeave={() => { setCursorVariant('default'); setCursorText(''); }}
              >
                <div className="relative aspect-[16/9] md:aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-theme-coral/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="portfolio-img absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[0.76,0,0.24,1] group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-theme-bg/90 via-theme-bg/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500 z-10" />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1]">
                    <div className="text-theme-coral font-semibold text-xs tracking-widest uppercase mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.category}</div>
                    <h3 className="text-3xl md:text-5xl font-display font-medium text-white">{project.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
