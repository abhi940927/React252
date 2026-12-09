import { GitBranch, Layers, Leaf, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AutumnLeavesEffect from '../effects/AutumnLeavesEffect';

gsap.registerPlugin(ScrollTrigger);

const AUTUMN_CHALLENGES = [
  {
    icon: Layers,
    label: 'React Hooks',
    detail: 'Mastering useState, useEffect & custom hooks through real bugs',
  },
  {
    icon: GitBranch,
    label: 'Routing & Navigation',
    detail: 'Connecting multi-view apps without losing state',
  },
  {
    icon: Rocket,
    label: 'Real-World Projects',
    detail: 'Turning console errors into breakthroughs & shipped work',
  },
];

export default function OctoberAutumnSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.oct-reveal', {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="october"
      ref={sectionRef}
      className="season-section season-autumn"
      data-season="october"
    >
      <AutumnLeavesEffect isActive={isActive} />
      <div className="autumn-warm-glow" aria-hidden="true" />

      <div className="container season-content-container">
        <div className="season-pill pill-autumn oct-reveal">
          <Leaf size={14} />
          <span className="font-mono">CHAPTER 03 · OCTOBER 2026 · AUTUMN</span>
        </div>

        <h2 className="season-headline display-title oct-reveal">
          Not every line of code worked. Not every concept was easy.{' '}
          <em className="italic-autumn">But every challenge taught us something.</em>
        </h2>

        <p className="season-lead oct-reveal">
          From debugging errors to understanding React, every difficulty became an opportunity to
          grow.
        </p>

        <div className="season-cards-grid oct-reveal">
          {AUTUMN_CHALLENGES.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="season-glass-card autumn-card"
              >
                <div className="card-icon-badge badge-autumn">
                  <Icon size={18} />
                </div>
                <h3 className="font-serif card-title">{item.label}</h3>
                <p className="card-desc">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
