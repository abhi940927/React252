import { Quote, Sun } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GoldenParticlesEffect from '../effects/GoldenParticlesEffect';

gsap.registerPlugin(ScrollTrigger);

export default function NovemberGoldenSection({ isActive }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.nov-parallax-card', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.from('.nov-reveal', {
        y: 38,
        opacity: 0,
        duration: 0.95,
        stagger: 0.15,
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
      id="november"
      ref={sectionRef}
      className="season-section season-golden"
      data-season="november"
    >
      <GoldenParticlesEffect isActive={isActive} />
      <div className="golden-sunset-glow" aria-hidden="true" />

      <div className="container season-content-container">
        <div className="season-pill pill-golden nov-reveal">
          <Sun size={14} />
          <span className="font-mono">CHAPTER 04 · NOVEMBER 2026 · GOLDEN SUNSET</span>
        </div>

        <h2 className="season-headline display-title nov-reveal">
          Some lessons are written in notebooks.{' '}
          <em className="italic-golden">Others stay in our hearts.</em>
        </h2>

        <p className="season-lead nov-reveal">
          Thank you, Ma&apos;am, for your patience, guidance, encouragement, and dedication. You made
          our learning journey meaningful.
        </p>

        <blockquote className="golden-tribute-card nov-parallax-card nov-reveal">
          <Quote size={22} className="golden-quote-icon" />
          <p className="font-serif golden-quote-text">
            &ldquo;Behind every confident developer is a teacher who believed in their potential.
            A great teacher doesn&apos;t just teach a subject; they inspire students to build a
            better future.&rdquo;
          </p>
          <footer className="font-mono golden-quote-meta">
            THANK YOU FOR BEING PART OF OUR JOURNEY · REACT252
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
