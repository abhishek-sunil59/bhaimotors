import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCursor } from '../context/CursorContext';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: "Bespoke Body Styling", desc: "Custom widebody kits, splitters, and aerodynamics.", img: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&q=80" },
  { title: "Advanced Lighting", desc: "Laser LEDs, custom DRLs, and dynamic taillights.", img: "https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=800&q=80" },
  { title: "Performance Tuning", desc: "ECU remaps, exhaust systems, and suspension upgrades.", img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80" },
  { title: "Premium Finishes", desc: "Paint protection film, ceramic coating, and custom wraps.", img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80" },
  { title: "Interior Refinement", desc: "Alcantara re-trimming, starlight headliners, and carbon fiber.", img: "https://images.unsplash.com/photo-1611831818783-7d9ea63a2342?w=800&q=80" },
];

export const Services = () => {
  const containerRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { setCursorVariant } = useCursor();

  useEffect(() => {
    gsap.fromTo(rowsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      }
    );
  }, []);

  return (
    <section ref={containerRef} id="services" className="py-32 bg-theme-dark relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-theme-coral text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-12">Expertise</div>
        
        <div className="flex flex-col border-t border-white/10">
          {services.map((service, i) => (
            <div 
              key={i}
              ref={(el: HTMLDivElement | null) => { rowsRef.current[i] = el; }}
              className="group relative flex flex-col md:flex-row justify-between items-start md:items-center py-10 md:py-16 border-b border-white/10 cursor-pointer overflow-hidden"
              onMouseEnter={() => setCursorVariant('project')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <div className="absolute inset-0 bg-theme-bg translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.76,0,0.24,1] z-0" />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-4 md:gap-16 w-full items-start md:items-center">
                <span className="text-gray-600 font-display text-xl w-12 transition-colors duration-300 group-hover:text-theme-coral/50">0{i+1}</span>
                <h3 className="text-3xl md:text-5xl lg:text-7xl font-display font-medium text-white group-hover:text-theme-coral transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-sans md:ml-auto max-w-[200px] text-sm group-hover:text-white transition-colors duration-300">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
