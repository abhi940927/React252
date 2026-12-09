import { Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SpecialAppreciationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.special-parallax-ring', {
        y: -70,
        rotation: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.from('.special-reveal', {
        y: 38,
        opacity: 0,
        duration: 1,
        stagger: 0.18,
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
    <section ref={sectionRef} className="section-shell special-section">
      <div className="special-parallax-ring" aria-hidden="true" />
      <div
        className="ambient-glow"
        style={{
          width: '680px',
          height: '440px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(232, 125, 125, 0.14) 0%, rgba(229, 184, 105, 0.08) 45%, transparent 72%)',
        }}
      />

      <div className="container special-container">
        <div className="special-badge special-reveal">
          <Sparkles size={14} />
          <span className="font-mono">A TEACHER&apos;S IMPACT</span>
        </div>

        <h2 className="display-title special-quote special-reveal">
          &ldquo;Behind every confident developer is a teacher who{' '}
          <em className="display-italic">believed in their potential.</em>&rdquo;
        </h2>

        <div className="special-highlight-box glass-card special-reveal">
          <span className="font-mono special-highlight-kicker">FROM ALL OF US IN REACT252</span>
          <p className="font-serif special-highlight-text">
            Thank You for Being Part of Our Journey.
          </p>
        </div>
      </div>
    </section>
  );
}
