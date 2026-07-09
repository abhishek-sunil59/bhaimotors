import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'Consultation', desc: 'Discuss your vision, budget, and requirements with our expert designers.' },
  { num: '02', title: 'Concept & Selection', desc: 'We propose a bespoke design concept and you select the premium parts.' },
  { num: '03', title: 'Precision Installation', desc: 'Our master technicians meticulously install and finish every detail.' },
  { num: '04', title: 'Final Delivery', desc: 'Experience the reveal of your transformed, extraordinary vehicle.' },
];

export const Process = () => {
  const containerRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const svgLineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollWidth = scrollContainerRef.current!.scrollWidth - window.innerWidth;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
        }
      });

      tl.to(scrollContainerRef.current, {
        x: -scrollWidth,
        ease: "none"
      });

      if (svgLineRef.current) {
        const length = svgLineRef.current.getTotalLength();
        gsap.set(svgLineRef.current, { strokeDasharray: length, strokeDashoffset: length });
        
        tl.to(svgLineRef.current, {
          strokeDashoffset: 0,
          ease: "none"
        }, 0);
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="process" className="h-screen bg-theme-dark relative z-10 overflow-hidden flex items-center">
      <div className="absolute top-24 left-6 md:left-24 z-20">
        <div className="text-theme-coral text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-6">Process</div>
        <h2 className="text-4xl md:text-6xl font-display font-medium text-white">How We Work</h2>
      </div>

      <div ref={scrollContainerRef} className="flex px-[10vw] md:px-[20vw] mt-24 relative items-center min-w-max h-full">
        
        <svg className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 z-0 overflow-visible" preserveAspectRatio="none">
          <path ref={svgLineRef} d="M0,1 L10000,1" stroke="#F2B8C6" strokeWidth="2" fill="none" className="opacity-50" />
        </svg>

        {steps.map((step, i) => (
          <div key={i} className="relative z-10 w-[300px] md:w-[450px] flex flex-col pt-12 px-12 group">
            <div className="w-5 h-5 bg-theme-coral rounded-full absolute top-0 left-12 -translate-y-[11px] border-4 border-theme-dark shadow-[0_0_15px_#F2B8C6] group-hover:scale-150 transition-transform duration-300" />
            <span className="text-7xl font-display font-black text-white/5 mb-6 group-hover:text-white/10 transition-colors duration-300">{step.num}</span>
            <h3 className="text-3xl font-display font-medium text-white mb-4">{step.title}</h3>
            <p className="text-gray-400 font-sans text-lg">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
