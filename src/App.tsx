import React, { useState, useEffect } from 'react';
import { LenisProvider } from './context/LenisProvider';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  return (
    <LenisProvider>
      <CursorProvider>
        <div className={`w-full min-h-screen bg-theme-bg text-white font-sans ${isLoading ? 'cursor-wait' : 'cursor-none'} selection:bg-theme-coral selection:text-white`}>
          <CustomCursor />
          
          <Preloader onComplete={() => setIsLoading(false)} />
          
          {!isLoading && <Navbar />}

          <main className={`${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000 delay-500`}>
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <CTA />
            <Footer />
          </main>
        </div>
      </CursorProvider>
    </LenisProvider>
  );
}

export default App;
