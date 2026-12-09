import { RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

export default function FarewellCake() {
  const stageRef = useRef(null);
  const [isCut, setIsCut] = useState(false);
  const [knifeVisible, setKnifeVisible] = useState(false);
  const [knifePos, setKnifePos] = useState({ x: 0, y: 0 });
  const [isSlicingMotion, setIsSlicingMotion] = useState(false);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setKnifePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleSliceCake = () => {
    setIsSlicingMotion(true);
    setTimeout(() => setIsSlicingMotion(false), 320);
    if (!isCut) {
      setIsCut(true);
    }
  };

  return (
    <div className="cake-section-wrap">
      <p className="font-mono cake-instruction">
        {isCut
          ? 'CAKE SLICED! CELEBRATING REACT252 MEMORIES 🎂'
          : 'MOVE YOUR CURSOR KNIFE OVER THE CAKE & CLICK TO CUT IT'}
      </p>

      <div
        ref={stageRef}
        className={`cake-stage ${knifeVisible ? 'has-custom-knife' : ''}`}
        onMouseEnter={() => setKnifeVisible(true)}
        onMouseLeave={() => setKnifeVisible(false)}
        onMouseMove={handleMouseMove}
        onClick={handleSliceCake}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSliceCake();
          }
        }}
        aria-label="Farewell Cake — click to cut with knife"
      >
        {/* Custom Cursor Knife */}
        {knifeVisible && (
          <div
            className={`cursor-knife ${isSlicingMotion ? 'is-slicing' : ''}`}
            style={{
              transform: `translate(${knifePos.x - 14}px, ${knifePos.y - 52}px)`,
            }}
            aria-hidden="true"
          >
            <svg width="64" height="64" viewBox="0 0 64 64">
              {/* Blade */}
              <path
                d="M12 54 L42 14 C46 18 46 25 40 32 L18 56 Z"
                fill="url(#knifeBlade)"
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              {/* Handle */}
              <path
                d="M42 14 L54 4 C56 2 59 5 57 8 L45 18 Z"
                fill="#78350f"
                stroke="#fbbf24"
                strokeWidth="1"
              />
              <defs>
                <linearGradient id="knifeBlade" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="100%" stopColor="#94a3b8" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}

        {/* Celebration Sparkles when cut */}
        {isCut && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="cake-celebration-banner"
          >
            <Sparkles size={16} />
            <span className="font-serif">
              Happy Farewell, Ma&apos;am Anzah Basir! 🎂❤️
            </span>
          </motion.div>
        )}

        {/* Two-half SVG Cake that splits on cut */}
        <div className="cake-svg-container">
          {/* Left Half */}
          <motion.svg
            width="160"
            height="190"
            viewBox="0 0 160 190"
            animate={{
              x: isCut ? -18 : 0,
              rotate: isCut ? -4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
            className="cake-half-svg"
          >
            {/* Candle 1 */}
            <rect x="78" y="22" width="10" height="32" rx="3" fill="#bae6fd" />
            <ellipse cx="83" cy="14" rx="5" ry="9" fill="#fbbf24" className="candle-flame" />
            {/* Top Tier Left */}
            <path d="M50 54 H160 V96 H50 Z" fill="#fbcfe8" />
            <path d="M50 54 H160 V68 Q145 78 130 68 T100 68 T70 68 T50 68 Z" fill="#fff1f2" />
            {/* Bottom Tier Left */}
            <path d="M22 96 H160 V154 H22 Z" fill="#f59e0b" />
            <path d="M22 96 H160 V112 Q140 124 120 112 T80 112 T40 112 T22 112 Z" fill="#fef3c7" />
            {/* Inner Sponge exposed when cut */}
            {isCut && <rect x="150" y="56" width="10" height="96" fill="#fde68a" opacity="0.9" />}
            {/* Plate Left */}
            <rect x="6" y="154" width="154" height="12" rx="6" fill="#cbd5e1" />
          </motion.svg>

          {/* Right Half */}
          <motion.svg
            width="160"
            height="190"
            viewBox="0 0 160 190"
            animate={{
              x: isCut ? 18 : 0,
              rotate: isCut ? 4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
            className="cake-half-svg"
          >
            {/* Candle 2 */}
            <rect x="72" y="22" width="10" height="32" rx="3" fill="#fde68a" />
            <ellipse cx="77" cy="14" rx="5" ry="9" fill="#fb923c" className="candle-flame" />
            {/* Top Tier Right */}
            <path d="M0 54 H110 V96 H0 Z" fill="#f9a8d4" />
            <path d="M0 54 H110 V68 Q95 78 80 68 T45 68 T15 68 T0 68 Z" fill="#fff1f2" />
            {/* Bottom Tier Right */}
            <path d="M0 96 H138 V154 H0 Z" fill="#d97706" />
            <path d="M0 96 H138 V112 Q115 124 95 112 T55 112 T15 112 T0 112 Z" fill="#fef3c7" />
            {/* Inner Sponge exposed when cut */}
            {isCut && <rect x="0" y="56" width="10" height="96" fill="#fde68a" opacity="0.9" />}
            {/* Plate Right */}
            <rect x="0" y="154" width="154" height="12" rx="6" fill="#94a3b8" />
          </motion.svg>
        </div>
      </div>

      {isCut && (
        <button
          type="button"
          onClick={() => setIsCut(false)}
          className="cake-reset-btn font-mono"
        >
          <RotateCcw size={13} />
          <span>Reset Cake</span>
        </button>
      )}
    </div>
  );
}
