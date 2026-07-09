import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current || !statsRef.current) return;

    const split = new SplitType(textRef.current, { types: 'words' });

    gsap.fromTo(split.words, 
      { opacity: 0.1, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          end: "top 25%",
          scrub: true,
        }
      }
    );

    const stats = statsRef.current.querySelectorAll('.stat-number');
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target') || '0', 10);
      gsap.to(stat, {
        innerHTML: target,
        duration: 2.5,
        ease: "power3.out",
        snap: { innerHTML: 1 },
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          once: true
        }
      });
    });

    return () => split.revert();
  }, []);

  return (
    <section ref={containerRef} id="about" className="py-32 bg-theme-bg relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-theme-coral text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-8">Introduction</div>
          <h2 ref={textRef} className="text-4xl md:text-6xl font-display font-medium leading-[1.1] text-white mb-24">
            We are a premium automotive design studio. Specializing in bespoke aesthetics, advanced lighting, and high-performance modifications that transform ordinary vehicles into extraordinary statements.
          </h2>

          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
            {[
              { label: 'Projects Completed', target: 2500, suffix: '+' },
              { label: 'Years Experience', target: 15, suffix: '+' },
              { label: 'Awards Won', target: 42, suffix: '' },
              { label: 'Global Clients', target: 300, suffix: '+' }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <div className="flex items-baseline mb-2 overflow-hidden">
                  <span className="text-5xl md:text-6xl font-display font-bold text-theme-coral stat-number" data-target={stat.target}>0</span>
                  <span className="text-4xl font-display font-bold text-theme-coral">{stat.suffix}</span>
                </div>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
