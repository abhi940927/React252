import { ArrowDown, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection({ onScrollNext }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-meta-item', {
        y: -16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
      })
        .from(
          '.hero-badge',
          {
            scale: 0.9,
            y: 18,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.35'
        )
        .from(
          '.hero-line-inner',
          {
            yPercent: 115,
            opacity: 0,
            duration: 1.05,
            stagger: 0.14,
            ease: 'power4.out',
          },
          '-=0.35'
        )
        .from(
          '.hero-sub',
          {
            y: 22,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.55'
        )
        .from(
          '.hero-tribute-plaque',
          {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.85,
          },
          '-=0.5'
        )
        .from(
          '.hero-scroll-cue',
          {
            y: 16,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.4'
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={rootRef} className="hero-section">
      {/* Ambient spotlights */}
      <div
        className="ambient-glow"
        style={{
          width: '560px',
          height: '560px',
          top: '-140px',
          left: '10%',
          background: 'radial-gradient(circle, rgba(229, 184, 105, 0.16) 0%, transparent 70%)',
        }}
      />
      <div
        className="ambient-glow"
        style={{
          width: '480px',
          height: '480px',
          bottom: '-80px',
          right: '6%',
          background: 'radial-gradient(circle, rgba(232, 125, 125, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="container hero-container">
        {/* Top Exhibition Metadata Bar */}
        <header className="hero-meta-bar">
          <div className="hero-meta-item font-mono">
            LOVELY PROFESSIONAL UNIVERSITY (LPU)
          </div>
          <div className="hero-meta-item font-mono hero-meta-center">
            AUGUST 2026 — DECEMBER 09, 2026
          </div>
          <div className="hero-meta-item font-mono">
            LAST CLASS · SEMESTER FAREWELL
          </div>
        </header>

        {/* Centerpiece Editorial Composition */}
        <div className="hero-center">
          <div className="hero-badge">
            <span className="hero-badge-dot pulse-dot" />
            <span className="font-mono">REACT252</span>
            <span className="hero-badge-divider" />
            <span className="hero-badge-occasion">FINAL SESSION TRIBUTE</span>
          </div>

          <h1 className="hero-headline display-title">
            <span className="hero-line-mask">
              <span className="hero-line-inner">Every Ending Begins</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line-inner">
                a <em className="display-italic">New Journey.</em>
              </span>
            </span>
          </h1>

          <p className="hero-sub">
            A little appreciation for someone who made our React journey special.
          </p>

          <div className="hero-tribute-plaque glass-card">
            <div className="plaque-glow" />
            <div className="plaque-icon">
              <Sparkles size={16} />
            </div>
            <div className="plaque-content">
              <span className="plaque-kicker font-mono">DEDICATED WITH GRATITUDE TO</span>
              <span className="plaque-name font-serif">
                Thank You, Ma&apos;am Anzah Basir <span aria-label="heart">❤️</span>
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Scroll Indicator */}
        <div className="hero-footer">
          <button
            type="button"
            onClick={onScrollNext}
            className="hero-scroll-cue"
            aria-label="Scroll to appreciation letter"
          >
            <span className="scroll-cue-ring">
              <ArrowDown size={15} className="scroll-cue-arrow" />
            </span>
            <span className="font-mono scroll-cue-text">SCROLL TO BEGIN THE TRIBUTE</span>
          </button>
        </div>
      </div>
    </section>
  );
}
