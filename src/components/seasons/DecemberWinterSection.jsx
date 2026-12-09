import { Heart, RotateCcw, Snowflake, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SnowfallEffect from '../effects/SnowfallEffect';
import FloatingBalloons from '../interactive/FloatingBalloons';
import FarewellCake from '../interactive/FarewellCake';
import SantaGifts from '../interactive/SantaGifts';
import FarewellTerminal from '../interactive/FarewellTerminal';

gsap.registerPlugin(ScrollTrigger);

export default function DecemberWinterSection({ isActive, onReplayTop }) {
  const sectionRef = useRef(null);
  const [tributeCount, setTributeCount] = useState(0);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dec-reveal', {
        y: 40,
        opacity: 0,
        duration: 1.05,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.dec-teacher-reveal', {
        scale: 0.92,
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.dec-teacher-plaque',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSendTribute = () => {
    setTributeCount((c) => c + 1);
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev.slice(-7), id]);
  };

  return (
    <section
      id="december"
      ref={sectionRef}
      className="season-section season-winter"
      data-season="december"
    >
      <SnowfallEffect isActive={isActive} celebrationBoost={tributeCount} />
      <div className="winter-aurora-glow" aria-hidden="true" />

      <div className="container winter-container">
        <div className="season-pill pill-winter dec-reveal">
          <Snowflake size={14} />
          <span className="font-mono">CHAPTER 05 · DECEMBER 09, 2026 · WINTER FAREWELL</span>
        </div>

        <p className="winter-kicker font-mono dec-reveal">
          AND JUST LIKE THAT, OUR SEMESTER BECOMES A MEMORY.
        </p>

        <p className="winter-dates font-serif dec-reveal">
          From August 2026 to December 09, 2026.
        </p>

        <p className="winter-memory-line dec-reveal">
          Five months of learning. Countless lines of code. Endless debugging. And memories that
          will stay forever.
        </p>

        {/* Focal Point: Teacher Appreciation Reveal */}
        <div className="dec-teacher-plaque dec-teacher-reveal">
          <div className="plaque-shimmer" aria-hidden="true" />
          <span className="font-mono plaque-top-label">DEDICATED WITH ALL OUR HEART</span>
          <h2 className="display-title teacher-focal-name">
            THANK YOU, <br />
            <em className="italic-winter">MA&apos;AM ANZAH BASIR</em>{' '}
            <span aria-label="heart">❤️</span>
          </h2>
          <p className="teacher-impact-quote">
            &ldquo;Your lessons may have ended, but your impact will continue in everything we
            build.&rdquo;
          </p>
        </div>

        <div className="winter-signature dec-reveal">
          <p className="font-serif sig-respect">With Respect and Gratitude,</p>
          <p className="font-serif sig-students">Your React252 Students</p>
          <p className="font-mono sig-lpu">Lovely Professional University</p>
        </div>

        {/* Developer Farewell Terminal */}
        <div className="dec-reveal" style={{ width: '100%' }}>
          <FarewellTerminal />
        </div>

        {/* Interactive Floating Balloons */}
        <div className="dec-reveal" style={{ width: '100%' }}>
          <FloatingBalloons />
        </div>

        {/* Interactive Santa Gift Boxes */}
        <div className="dec-reveal" style={{ width: '100%' }}>
          <SantaGifts />
        </div>

        {/* Interactive Cursor-Knife Cake */}
        <div className="dec-reveal" style={{ width: '100%' }}>
          <FarewellCake />
        </div>

        <div className="farewell-actions dec-reveal">
          <div className="tribute-btn-wrap">
            <motion.button
              type="button"
              onClick={handleSendTribute}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="tribute-celebrate-btn winter-tribute-btn"
            >
              <Heart size={18} fill={tributeCount > 0 ? 'currentColor' : 'none'} />
              <span>
                {tributeCount === 0
                  ? 'Send Classroom Tribute ❤️'
                  : `Thank You, Ma'am! (${tributeCount})`}
              </span>
              <Sparkles size={16} />
            </motion.button>

            {hearts.map((id) => (
              <span key={id} className="tribute-float-heart" aria-hidden="true">
                ❤️
              </span>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={onReplayTop}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="tribute-replay-btn"
          >
            <RotateCcw size={15} />
            <span>Replay from August</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
