import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import { HeroBackground } from './HeroBackground';
import { Magnetic } from './Magnetic';
import { useCursor } from '../context/CursorContext';
import ShinyText from './ShinyText';

export const Hero = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const { setCursorVariant, setCursorText } = useCursor();

  useEffect(() => {
    if (!headlineRef.current) return;

    const tl = gsap.timeline();

    tl.fromTo(headlineRef.current,
      { y: 100, opacity: 0, rotateZ: 5 },
      {
        y: 0,
        opacity: 1,
        rotateZ: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.5
      }
    );

    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.5"
      );
    }

  }, []);

  return (
    <section id="home" className="relative h-screen w-full flex flex-col justify-center overflow-hidden">
      <HeroBackground />

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="flex flex-col items-start max-w-[90vw]">
          <div className="overflow-hidden mb-6">
            <span className="block text-theme-coral tracking-[0.3em] uppercase text-xs md:text-sm font-semibold">
              Premium Auto Body Shop
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="text-[clamp(3.5rem,10vw,9rem)] leading-[0.85] font-display font-black text-white uppercase"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 120%, 0% 120%)' }}
          >
            <ShinyText text="Bhai Motors" color="white" shineColor="rgba(255,255,255,0.8)" speed={3} /><br />
          </h1>

          <p ref={subtitleRef} className="mt-8 text-xl md:text-3xl lg:text-4xl font-sans text-gray-300 max-w-4xl leading-relaxed">
            Kerala's premier destination for car body parts, lights, and accessories. Quality service, fair pricing, and expert staff.
          </p>

          <div className="mt-16">
            <Magnetic>
              <a
                href="#services"
                onMouseEnter={() => { setCursorVariant('project'); setCursorText('Explore'); }}
                onMouseLeave={() => { setCursorVariant('default'); setCursorText(''); }}
                className="px-10 py-5 bg-theme-coral hover:bg-white text-theme-bg rounded-full font-bold transition-all uppercase tracking-wider text-sm flex items-center gap-3 relative overflow-hidden group inline-flex"
              >
                <span className="relative z-10">Discover Services</span>
                <div className="w-2 h-2 bg-theme-bg rounded-full animate-pulse relative z-10 group-hover:bg-theme-coral" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
};
