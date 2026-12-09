import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import NavbarDock from './components/NavbarDock';
import ScrollStarEffect from './components/effects/ScrollStarEffect';
import AugustMonsoonSection from './components/seasons/AugustMonsoonSection';
import SeptemberSpringSection from './components/seasons/SeptemberSpringSection';
import OctoberAutumnSection from './components/seasons/OctoberAutumnSection';
import NovemberGoldenSection from './components/seasons/NovemberGoldenSection';
import DecemberWinterSection from './components/seasons/DecemberWinterSection';

gsap.registerPlugin(ScrollTrigger);

const SEASON_IDS = ['august', 'september', 'october', 'november', 'december'];

export default function App() {
  const [activeSection, setActiveSection] = useState('august');
  const [visibleSeasons, setVisibleSeasons] = useState(() => new Set(['august']));
  const lenisRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Activate each seasonal effect only when its section is intersecting viewport
    const effectObserver = new IntersectionObserver(
      (entries) => {
        setVisibleSeasons((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            if (entry.isIntersecting) {
              next.add(entry.target.id);
            } else {
              next.delete(entry.target.id);
            }
          }
          return next;
        });
      },
      { threshold: 0.12 }
    );

    // Highlight current chapter in dock
    const dockObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    SEASON_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        effectObserver.observe(el);
        dockObserver.observe(el);
      }
    });

    return () => {
      effectObserver.disconnect();
      dockObserver.disconnect();
      window.removeEventListener('scroll', updateProgress);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-fill" />
      </div>

      <div className="film-grain" aria-hidden="true" />
      <ScrollStarEffect />

      <main className={`seasons-main theme-${activeSection}`}>
        <AugustMonsoonSection
          isActive={visibleSeasons.has('august')}
          onScrollNext={() => scrollToSection('september')}
        />
        <SeptemberSpringSection isActive={visibleSeasons.has('september')} />
        <OctoberAutumnSection isActive={visibleSeasons.has('october')} />
        <NovemberGoldenSection isActive={visibleSeasons.has('november')} />
        <DecemberWinterSection
          isActive={visibleSeasons.has('december')}
          onReplayTop={() => scrollToSection('august')}
        />
      </main>

      <NavbarDock activeSection={activeSection} onNavigate={scrollToSection} />
    </>
  );
}
