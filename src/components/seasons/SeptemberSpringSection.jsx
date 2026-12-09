import { Atom, Blocks, Flower2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BlossomEffect from '../effects/BlossomEffect';

gsap.registerPlugin(ScrollTrigger);

const SPRING_TOPICS = [
  {
    icon: Atom,
    label: 'React Fundamentals',
    detail: 'JSX, Virtual DOM & declarative UI trees',
  },
  {
    icon: Blocks,
    label: 'Components & Props',
    detail: 'Composable building blocks & clean data flow',
  },
  {
    icon: Zap,
    label: 'State & Events',
    detail: 'Bringing every interface to life with interaction',
  },
];

export default function SeptemberSpringSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sep-reveal', {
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
      id="september"
      ref={sectionRef}
      className="season-section season-spring"
      data-season="september"
    >
      <BlossomEffect isActive={isActive} />
      <div className="spring-sunlight-glow" aria-hidden="true" />

      <div className="container season-content-container">
        <div className="season-pill pill-spring sep-reveal">
          <Flower2 size={14} />
          <span className="font-mono">CHAPTER 02 · SEPTEMBER 2026 · SPRING</span>
        </div>

        <h2 className="season-headline display-title sep-reveal">
          Just like flowers bloom with time,{' '}
          <em className="italic-spring">knowledge grows with every lesson.</em>
        </h2>

        <p className="season-lead sep-reveal">
          Every component, every hook, every concept brought us one step closer to becoming better
          developers.
        </p>

        <div className="season-cards-grid sep-reveal">
          {SPRING_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={topic.label}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="season-glass-card spring-card"
              >
                <div className="card-icon-badge badge-spring">
                  <Icon size={18} />
                </div>
                <h3 className="font-serif card-title">{topic.label}</h3>
                <p className="card-desc">{topic.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
