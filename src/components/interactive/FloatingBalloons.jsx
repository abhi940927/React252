import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const BALLOONS = [
  {
    id: 'b1',
    color: 'linear-gradient(145deg, #fde68a 0%, #d97706 100%)',
    glow: 'rgba(251, 191, 36, 0.38)',
    label: '01',
    message: 'Thank you for answering every single doubt with patience & a smile! 💛',
    delay: 0,
  },
  {
    id: 'b2',
    color: 'linear-gradient(145deg, #fbcfe8 0%, #db2777 100%)',
    glow: 'rgba(244, 114, 182, 0.38)',
    label: '02',
    message: 'From our first JSX line to real React projects — you made it possible! ✨',
    delay: 0.4,
  },
  {
    id: 'b3',
    color: 'linear-gradient(145deg, #bae6fd 0%, #0284c7 100%)',
    glow: 'rgba(56, 189, 248, 0.38)',
    label: '03',
    message: "Best React252 Faculty at LPU — Thank you, Ma'am Anzah Basir! ❤️",
    delay: 0.8,
  },
  {
    id: 'b4',
    color: 'linear-gradient(145deg, #ddd6fe 0%, #7c3aed 100%)',
    glow: 'rgba(167, 139, 250, 0.38)',
    label: '04',
    message: 'Five months of debugging, learning & memories we will never forget! 💻',
    delay: 1.2,
  },
  {
    id: 'b5',
    color: 'linear-gradient(145deg, #fed7aa 0%, #ea580c 100%)',
    glow: 'rgba(251, 146, 60, 0.38)',
    label: '05',
    message: 'Wishing you endless happiness, health, and success ahead, Ma’am! 🌟',
    delay: 1.6,
  },
];

export default function FloatingBalloons() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="balloons-stage">
      <p className="font-mono balloons-hint">
        HOVER OR TAP EACH BALLOON TO REVEAL A MESSAGE
      </p>

      <div className="balloons-row">
        {BALLOONS.map((b) => {
          const isOpen = activeId === b.id;
          return (
            <div
              key={b.id}
              className="balloon-slot"
              onMouseEnter={() => setActiveId(b.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(isOpen ? null : b.id)}
            >
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="balloon-message-bubble"
                    role="status"
                  >
                    {b.message}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                animate={{
                  y: isOpen ? -14 : [0, -12, 0],
                  scale: isOpen ? 1.18 : 1,
                }}
                transition={
                  isOpen
                    ? { type: 'spring', stiffness: 280, damping: 18 }
                    : {
                        y: {
                          duration: 3.4 + b.delay * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: b.delay,
                        },
                      }
                }
                className="balloon-body"
                style={{
                  background: b.color,
                  boxShadow: isOpen
                    ? `0 22px 44px ${b.glow}, inset -10px -14px 24px rgba(0,0,0,0.22)`
                    : `0 12px 26px ${b.glow}, inset -8px -12px 18px rgba(0,0,0,0.2)`,
                }}
              >
                <span className="balloon-shine" />
                <span className="font-mono balloon-num">{b.label}</span>
                <span className="balloon-knot" />
              </motion.div>

              <svg
                className="balloon-string"
                width="20"
                height="52"
                viewBox="0 0 20 52"
                aria-hidden="true"
              >
                <path
                  d="M10 0 Q15 14 8 26 T11 52"
                  fill="none"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}
