import { CalendarCheck2, Code2, Compass, Flag, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SEMESTER_MILESTONES = [
  {
    date: 'August 2026',
    tag: 'STARTED',
    title: 'First Line of React',
    description:
      'Stepping into React252 at Lovely Professional University — setting up our first projects, discovering JSX, and asking our very first questions.',
    icon: Flag,
    accent: 'gold',
  },
  {
    date: 'September 2026',
    tag: 'EXPLORING',
    title: 'Components & Curiosity',
    description:
      'Learning to think in components, passing props, and turning static ideas into living interfaces with every lecture.',
    icon: Compass,
    accent: 'react',
  },
  {
    date: 'October 2026',
    tag: 'CODING & DEBUGGING',
    title: 'State, Hooks & Breakthroughs',
    description:
      'Countless lines of code, late-night debugging sessions, and those unforgettable "aha!" moments when everything finally clicked.',
    icon: Code2,
    accent: 'gold',
  },
  {
    date: 'November 2026',
    tag: 'GROWING',
    title: 'Becoming Better Developers',
    description:
      'Connecting routes, managing complex flows, and building real-world projects with confidence and cleaner architecture.',
    icon: Sparkles,
    accent: 'rose',
  },
  {
    date: 'December 09, 2026',
    tag: 'COMPLETED',
    title: 'Last Class · Semester Farewell',
    description:
      'Five months of shared memories, endless learning, and gratitude for Ms. Anzah Basir — the semester ends here, our journey continues.',
    icon: CalendarCheck2,
    accent: 'rose',
  },
];

export default function SemesterTimelineSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.semester-header-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.semester-beam-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.semester-track-wrapper',
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.semester-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.semester-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="semester" ref={sectionRef} className="section-shell semester-section">
      <div
        className="ambient-glow"
        style={{
          width: '620px',
          height: '420px',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, rgba(229, 184, 105, 0.09) 0%, transparent 70%)',
        }}
      />

      <div className="container">
        <div className="semester-header">
          <span className="chapter-tag semester-header-reveal">
            03 / OUR JOURNEY TOGETHER
          </span>

          <div className="semester-title-row semester-header-reveal">
            <h2 className="display-title section-heading">
              From August 2026 to <em className="display-italic">December 09, 2026.</em>
            </h2>
            <div className="semester-dates-pill glass-card">
              <div className="date-endpoint">
                <span className="font-mono date-label">STARTED</span>
                <span className="date-value">August 2026</span>
              </div>
              <div className="date-arrow" aria-hidden="true">
                →
              </div>
              <div className="date-endpoint">
                <span className="font-mono date-label">COMPLETED</span>
                <span className="date-value highlight-gold">December 09, 2026</span>
              </div>
            </div>
          </div>

          <p className="section-lead semester-header-reveal">
            A journey of learning, coding, debugging, exploring React, asking questions, and
            becoming better developers.
          </p>
        </div>

        {/* Animated Semester Progress Beam */}
        <div className="semester-track-wrapper">
          <div className="semester-beam-track">
            <div className="semester-beam-fill" />
          </div>

          <div className="semester-grid">
            {SEMESTER_MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.date}
                  className={`semester-card glass-card accent-${item.accent}`}
                >
                  <div className="semester-card-top">
                    <span className="semester-node-dot" />
                    <span className="font-mono semester-tag">{item.tag}</span>
                    <span className="font-mono semester-index">0{idx + 1}</span>
                  </div>

                  <div className="semester-icon-wrap">
                    <Icon size={18} />
                  </div>

                  <div className="font-mono semester-date">{item.date}</div>
                  <h3 className="font-serif semester-card-title">{item.title}</h3>
                  <p className="semester-card-desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
