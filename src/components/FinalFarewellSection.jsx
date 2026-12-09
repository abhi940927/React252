import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalFarewellSection({ onReplayTop, onCelebrate }) {
  const sectionRef = useRef(null);
  const [applauseCount, setApplauseCount] = useState(0);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.farewell-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleTributeClick = () => {
    setApplauseCount((c) => c + 1);
    onCelebrate?.();
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev.slice(-6), id]);
  };

  return (
    <section id="farewell" ref={sectionRef} className="section-shell farewell-section">
      <div
        className="ambient-glow"
        style={{
          width: '720px',
          height: '520px',
          bottom: '-80px',
          left: '50%',
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(circle, rgba(229, 184, 105, 0.16) 0%, rgba(232, 125, 125, 0.12) 45%, transparent 72%)',
        }}
      />

      <div className="container farewell-container">
        <span className="chapter-tag farewell-reveal">05 / FINAL FAREWELL</span>

        <h2 className="display-title farewell-headline farewell-reveal">
          Classes End. Memories Stay. <br />
          <em className="display-italic">Lessons Last Forever.</em>
        </h2>

        <div className="farewell-dedication farewell-reveal">
          <span className="font-mono dedication-label">DEDICATED TO</span>
          <span className="font-serif dedication-name">Ms. Anzah Basir</span>
        </div>

        {/* Final Message Card */}
        <div className="farewell-message-card glass-card farewell-reveal">
          <p className="farewell-message-p">
            &ldquo;Five months of learning, countless lines of code, endless debugging, and memories
            that will stay forever.
          </p>
          <p className="farewell-message-p">
            Thank you, Ms. Anzah Basir, for being a part of our journey at Lovely Professional
            University.
          </p>
          <p className="farewell-message-meta font-mono">
            React252 – August to December 2026.
          </p>
          <p className="farewell-message-bold">
            The semester ends here, but our journey as developers continues.{' '}
            <span aria-label="heart">❤️</span>&rdquo;
          </p>

          <div className="farewell-signature-block">
            <p className="font-serif signature-line">With Respect and Gratitude,</p>
            <p className="font-serif signature-students">
              Your React252 Students <span aria-label="heart">❤️</span>
            </p>
            <p className="font-mono signature-uni">Lovely Professional University (LPU)</p>
          </div>
        </div>

        {/* Interactive Tribute Action */}
        <div className="farewell-actions farewell-reveal">
          <div className="tribute-btn-wrap">
            <button
              type="button"
              onClick={handleTributeClick}
              className="tribute-celebrate-btn"
            >
              <Heart size={18} fill={applauseCount > 0 ? 'currentColor' : 'none'} />
              <span>
                {applauseCount === 0
                  ? 'Send Classroom Tribute ❤️'
                  : `Thank You, Ma'am! (${applauseCount})`}
              </span>
              <Sparkles size={16} />
            </button>

            {bursts.map((b) => (
              <span key={b} className="tribute-float-heart" aria-hidden="true">
                ❤️
              </span>
            ))}
          </div>

          <button type="button" onClick={onReplayTop} className="tribute-replay-btn">
            <RotateCcw size={15} />
            <span>Replay from Top</span>
          </button>
        </div>

        <footer className="farewell-footer font-mono farewell-reveal">
          <span>REACT252 · LOVELY PROFESSIONAL UNIVERSITY (LPU)</span>
          <span>AUGUST 2026 – DECEMBER 09, 2026</span>
        </footer>
      </div>
    </section>
  );
}
