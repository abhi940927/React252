import { Heart, Quote } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LETTER_PARAGRAPHS = [
  'As we come to the end of our React252 journey, we want to express our heartfelt gratitude to you.',
  'Thank you for teaching us, guiding us, and making every class a valuable learning experience. From understanding the fundamentals of React to exploring its powerful concepts, we have learned much more than just programming.',
  'Your patience, support, and dedication have made this subject memorable for us.',
  'Although our React252 classes are coming to an end, the knowledge and lessons you have shared will stay with us throughout our journey as developers.',
];

export default function AppreciationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.letter-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.letter-body',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.faculty-card-sticky', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.appreciation-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="appreciation" ref={sectionRef} className="section-shell appreciation-section">
      <div className="container">
        <div className="appreciation-grid">
          {/* Left Sticky Editorial Rail */}
          <aside className="appreciation-rail">
            <div className="faculty-card-sticky glass-card">
              <span className="chapter-tag">02 / HEARTFELT GRATITUDE</span>

              <div className="faculty-crest">
                <div className="faculty-monogram font-serif">AB</div>
                <div className="faculty-meta">
                  <h2 className="faculty-name font-serif">Ms. Anzah Basir</h2>
                  <p className="faculty-role font-mono">FACULTY · REACT252</p>
                  <p className="faculty-uni">Lovely Professional University (LPU)</p>
                </div>
              </div>

              <div className="faculty-divider" />

              <div className="faculty-stats">
                <div className="stat-item">
                  <span className="stat-label font-mono">DURATION</span>
                  <span className="stat-value">Aug – Dec 09, 2026</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label font-mono">OCCASION</span>
                  <span className="stat-value">Last Class Farewell</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Editorial Letter */}
          <div className="letter-body">
            <p className="letter-salutation display-title letter-reveal">
              Dear <em className="display-italic">Ma&apos;am Anzah Basir,</em>
            </p>

            <div className="letter-paragraphs">
              {LETTER_PARAGRAPHS.map((text, idx) => (
                <p key={idx} className="letter-paragraph letter-reveal">
                  {text}
                </p>
              ))}
            </div>

            <blockquote className="letter-pullquote glass-card letter-reveal">
              <Quote size={20} className="pullquote-icon" />
              <p className="font-serif">
                &ldquo;A great teacher doesn&apos;t just teach a subject; they inspire students to
                build a better future.&rdquo;
              </p>
            </blockquote>

            <div className="letter-closing letter-reveal">
              <span className="letter-closing-text font-serif">
                Thank you for everything, Ma&apos;am!
              </span>
              <span className="letter-closing-heart">
                <Heart size={18} fill="currentColor" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
