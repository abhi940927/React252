import { Atom, Blocks, GitBranch, Layers, Rocket, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LEARNING_MODULES = [
  {
    step: '01',
    title: 'Understanding React Fundamentals',
    subtitle: 'Virtual DOM, JSX & Declarative UI',
    description:
      'Where it all started — seeing how HTML, CSS, and JavaScript unite into expressive JSX and a reactive UI tree.',
    snippet: '<App university="LPU" subject="React252" />',
    icon: Atom,
  },
  {
    step: '02',
    title: 'Components and Props',
    subtitle: 'Reusable Building Blocks & Data Flow',
    description:
      'Breaking complex interfaces into clean, composable components and passing data seamlessly with props.',
    snippet: 'function Card({ mentor, message }) { ... }',
    icon: Blocks,
  },
  {
    step: '03',
    title: 'State and Event Handling',
    subtitle: 'Interactive UI & Dynamic Updates',
    description:
      'Bringing pages to life — responding to clicks, inputs, and user interactions with reactive state.',
    snippet: 'const [memories, setMemories] = useState([]);',
    icon: Zap,
  },
  {
    step: '04',
    title: 'React Hooks',
    subtitle: 'useState, useEffect, useRef & Custom Hooks',
    description:
      'Mastering lifecycles, side effects, DOM references, and encapsulating logic into reusable custom hooks.',
    snippet: 'useEffect(() => { inspireStudents(); }, []);',
    icon: Layers,
  },
  {
    step: '05',
    title: 'Routing and Navigation',
    subtitle: 'Multi-View Experiences Without Reloads',
    description:
      'Connecting views, dynamic params, and seamless client-side transitions that feel like native apps.',
    snippet: '<Route path="/journey" element={<Future />} />',
    icon: GitBranch,
  },
  {
    step: '06',
    title: 'Building Real-World Projects',
    subtitle: 'From Classroom Concepts to Production',
    description:
      'Putting every lesson together — debugging, polishing, and shipping real applications we are proud of.',
    snippet: 'npm run build  // Ready for the world',
    icon: Rocket,
  },
];

export default function LearningJourneySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.learning-spine-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.learning-timeline',
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.5,
          },
        }
      );

      const cards = gsap.utils.toArray('.learning-item');
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 42,
          x: i % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="section-shell learning-section">
      <div className="container">
        <div className="learning-header">
          <span className="chapter-tag">04 / OUR LEARNING JOURNEY</span>
          <h2 className="display-title section-heading">
            Every Concept, <em className="display-italic">Crafted Together.</em>
          </h2>
          <p className="section-lead">
            Six milestones that transformed us from curious learners into confident React developers.
          </p>
        </div>

        <div className="learning-timeline">
          <div className="learning-spine" aria-hidden="true">
            <div className="learning-spine-fill" />
          </div>

          <div className="learning-list">
            {LEARNING_MODULES.map((mod, idx) => {
              const Icon = mod.icon;
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={mod.step}
                  className={`learning-item ${isEven ? 'is-left' : 'is-right'}`}
                >
                  <div className="learning-node" aria-hidden="true">
                    <span className="font-mono">{mod.step}</span>
                  </div>

                  <article className="learning-card glass-card">
                    <div className="learning-card-header">
                      <div className="learning-icon">
                        <Icon size={19} />
                      </div>
                      <span className="font-mono learning-subtitle">{mod.subtitle}</span>
                    </div>

                    <h3 className="font-serif learning-title">{mod.title}</h3>
                    <p className="learning-desc">{mod.description}</p>

                    <div className="learning-code-pill">
                      <span className="code-dot" />
                      <code className="font-mono">{mod.snippet}</code>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
