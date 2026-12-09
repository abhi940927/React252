import { ArrowDown, CloudRain } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import RainEffect from '../effects/RainEffect';

export default function AugustMonsoonSection({ isActive, onScrollNext }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.aug-meta', { y: -14, opacity: 0, duration: 0.7, stagger: 0.08 })
        .from('.aug-pill', { y: 16, opacity: 0, duration: 0.65 }, '-=0.3')
        .from('.aug-line-inner', { yPercent: 115, opacity: 0, duration: 1, stagger: 0.14, ease: 'power4.out' }, '-=0.35')
        .from('.aug-sub', { y: 20, opacity: 0, duration: 0.8 }, '-=0.45')
        .from('.aug-cue', { y: 14, opacity: 0, duration: 0.6 }, '-=0.35');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="august"
      ref={sectionRef}
      className="season-section season-monsoon"
      data-season="august"
    >
      <RainEffect isActive={isActive} />

      {/* Soft classroom-inspired warm window reflection */}
      <div className="monsoon-classroom-glow" aria-hidden="true" />

      <div className="container season-hero-container">
        <header className="hero-meta-bar">
          <div className="aug-meta font-mono">LOVELY PROFESSIONAL UNIVERSITY (LPU)</div>
          <div className="aug-meta font-mono hero-meta-center">REACT252 · AUG – DEC 09, 2026</div>
          <div className="aug-meta font-mono">FAREWELL STORY</div>
        </header>

        <div className="season-center-content">
          <div className="season-pill pill-monsoon aug-pill">
            <CloudRain size={14} />
            <span className="font-mono">CHAPTER 01 · AUGUST 2026 · MONSOON</span>
          </div>

          <h1 className="season-headline display-title">
            <span className="hero-line-mask">
              <span className="hero-line-inner aug-line-inner">Every beautiful journey</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line-inner aug-line-inner">
                begins with a <em className="italic-monsoon">first step.</em>
              </span>
            </span>
          </h1>

          <p className="season-lead aug-sub">
            August 2026 — A new semester, a new classroom, and a new journey with{' '}
            <span className="highlight-name">Ms. Anzah Basir</span>.
          </p>
        </div>

        <div className="hero-footer">
          <motion.button
            type="button"
            onClick={onScrollNext}
            whileHover={{ y: 3 }}
            whileTap={{ scale: 0.96 }}
            className="hero-scroll-cue aug-cue"
            aria-label="Scroll to September chapter"
          >
            <span className="scroll-cue-ring">
              <ArrowDown size={15} className="scroll-cue-arrow" />
            </span>
            <span className="font-mono scroll-cue-text">SCROLL THROUGH THE SEASONS</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
