import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader/Preloader';
import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { RootMap } from './components/RootMap/RootMap';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { CinematicCursor } from './components/Cursor/CinematicCursor';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [heroRevealStarted, setHeroRevealStarted] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const reveal = useCallback(() => setHeroRevealStarted(true), []);
  const complete = useCallback(() => setPreloaderDone(true), []);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (preloaderDone) {
      ScrollTrigger.refresh();
    }
  }, [preloaderDone]);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return (
    <>
      <div className="atmosphere-noise" aria-hidden="true" />
      <CinematicCursor reducedMotion={reducedMotion} />
      <Preloader
        reducedMotion={reducedMotion}
        onRevealStart={reveal}
        onComplete={complete}
      />
      <Navbar ready={heroRevealStarted} onNavigate={handleNavigate} />

      <main>
        <Hero
          ready={heroRevealStarted}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />
        <About reducedMotion={reducedMotion} />
        <RootMap reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>

      <Footer
        reducedMotion={reducedMotion}
        onNavigate={handleNavigate}
        onBackToTop={handleBackToTop}
      />
    </>
  );
};

export default App;
