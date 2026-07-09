import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Dock from './Dock';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const AboutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const WorkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const ServicesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export const Footer = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;
    
    const content = marqueeRef.current.children[0] as HTMLElement;
    const width = content.offsetWidth;
    
    gsap.to(marqueeRef.current, {
      x: -width,
      ease: "none",
      duration: 30,
      repeat: -1
    });
  }, []);

  return (
    <footer className="bg-theme-bg relative overflow-hidden pt-32 pb-10 border-t border-white/5 z-10">
      
      <div className="w-full overflow-hidden flex whitespace-nowrap mb-24 opacity-5 pointer-events-none">
        <div ref={marqueeRef} className="flex">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-[12vw] font-display font-black pr-16 text-white uppercase leading-none">
              BHAI MOTORS -
            </span>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-white/60 font-sans">
        <div className="md:col-span-2">
          <div className="text-3xl font-display font-bold text-white mb-6">BHAI <span className="text-theme-coral">MOTORS</span></div>
          <p className="max-w-xs text-sm leading-relaxed">
            Premium automotive styling and performance modifications. Elevating your driving experience with bespoke craftsmanship.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold tracking-widest text-xs uppercase mb-6">Menu</h4>
          <div className="-ml-2">
            <Dock
              items={[
                { icon: <HomeIcon />, label: 'Home', onClick: () => window.location.href = '#home' },
                { icon: <AboutIcon />, label: 'About', onClick: () => window.location.href = '#about' },
                { icon: <WorkIcon />, label: 'Work', onClick: () => window.location.href = '#work' },
                { icon: <ServicesIcon />, label: 'Services', onClick: () => window.location.href = '#services' },
              ]}
              panelHeight={56}
              baseItemSize={40}
              magnification={60}
            />
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold tracking-widest text-xs uppercase mb-6">Socials</h4>
          <div className="-ml-2">
            <Dock
              items={[
                { icon: <InstagramIcon />, label: 'Instagram', onClick: () => window.open('#', '_blank') },
                { icon: <YoutubeIcon />, label: 'YouTube', onClick: () => window.open('#', '_blank') },
                { icon: <TwitterIcon />, label: 'Twitter', onClick: () => window.open('#', '_blank') },
                { icon: <LinkedinIcon />, label: 'LinkedIn', onClick: () => window.open('#', '_blank') },
              ]}
              panelHeight={56}
              baseItemSize={40}
              magnification={60}
            />
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-32 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 tracking-widest uppercase font-medium">
        <span>© 2026 Bhai Motors. All rights reserved.</span>
        <span className="mt-4 md:mt-0 flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </span>
      </div>
    </footer>
  );
};
