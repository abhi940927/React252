import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { useState } from 'react';

const SANTA_GIFTS = [
  {
    id: 'g1',
    title: 'Golden Gratitude',
    boxBg: 'linear-gradient(145deg, #b91c1c 0%, #7f1d1d 100%)',
    ribbon: '#fbbf24',
    tag: 'GIFT 01 · FOR YOUR PATIENCE',
    message:
      "Ma'am, you didn't just teach us React components and hooks — you taught us how to think like real developers and never fear a difficult bug.",
  },
  {
    id: 'g2',
    title: 'Warmest Memory',
    boxBg: 'linear-gradient(145deg, #0369a1 0%, #0c4a6e 100%)',
    ribbon: '#e0f2fe',
    tag: 'GIFT 02 · AUG TO DEC 09',
    message:
      'From our very first class in August to December 09 — every patient explanation and every encouraging smile turned tough concepts into favorite memories.',
  },
  {
    id: 'g3',
    title: 'Santa’s Special Wish',
    boxBg: 'linear-gradient(145deg, #047857 0%, #064e3b 100%)',
    ribbon: '#fde68a',
    tag: 'GIFT 03 · WINTER BLESSING',
    message:
      'Wishing you a magical winter ahead filled with happiness, good health, and endless reasons to smile. You are truly one of a kind! 🎅✨',
  },
  {
    id: 'g4',
    title: 'Our Forever Promise',
    boxBg: 'linear-gradient(145deg, #9d174d 0%, #500724 100%)',
    ribbon: '#fbcfe8',
    tag: 'GIFT 04 · FROM REACT252',
    message:
      'Wherever our developer journeys take us after Lovely Professional University, your lessons and kindness will live on in everything we build. ❤️',
  },
];

export default function SantaGifts() {
  const [openedIds, setOpenedIds] = useState(() => new Set());

  const toggleGift = (id) => {
    setOpenedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="santa-gifts-stage">
      <div className="santa-header">
        <span className="santa-badge font-mono">
          <Gift size={14} />
          <span>SANTA&apos;S FAREWELL GIFTS · CLICK EACH BOX TO UNWRAP</span>
        </span>
      </div>

      <div className="santa-gifts-grid">
        {SANTA_GIFTS.map((gift) => {
          const isOpen = openedIds.has(gift.id);
          return (
            <motion.button
              key={gift.id}
              type="button"
              onClick={() => toggleGift(gift.id)}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`santa-gift-card ${isOpen ? 'is-unwrapped' : ''}`}
            >
              {/* Gift Box Visual */}
              <div className="gift-visual">
                {/* Lid */}
                <motion.div
                  animate={{
                    y: isOpen ? -18 : 0,
                    rotate: isOpen ? -10 : 0,
                    opacity: isOpen ? 0.85 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="gift-lid"
                  style={{ background: gift.boxBg }}
                >
                  <span
                    className="gift-bow"
                    style={{ borderColor: gift.ribbon }}
                  />
                  <span
                    className="gift-ribbon-h"
                    style={{ background: gift.ribbon }}
                  />
                </motion.div>

                {/* Base */}
                <div className="gift-base" style={{ background: gift.boxBg }}>
                  <span
                    className="gift-ribbon-v"
                    style={{ background: gift.ribbon }}
                  />
                  {isOpen && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="gift-sparkle-pop"
                    >
                      <Sparkles size={18} color={gift.ribbon} />
                    </motion.span>
                  )}
                </div>
              </div>

              <span className="font-mono gift-tag">{gift.tag}</span>
              <h3 className="font-serif gift-title">{gift.title}</h3>

              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.p
                    key="msg"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="gift-message"
                  >
                    &ldquo;{gift.message}&rdquo;
                  </motion.p>
                ) : (
                  <motion.span
                    key="cta"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-mono gift-unwrap-cta"
                  >
                    Tap to unwrap 🎁
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
