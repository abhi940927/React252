import { AnimatePresence, motion } from 'framer-motion';
import { Eraser, PenTool, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'react252_autographs_v1';

const INITIAL_AUTOGRAPHS = [
  {
    id: 'seed-1',
    name: 'Abhinav Singh',
    note: 'Thank you for making React252 unforgettable, Ma’am! ❤️',
    ink: '#fbbf24',
    signatureData: null,
    timestamp: 'Dec 09, 2026',
  },
  {
    id: 'seed-2',
    name: 'React252 Batch',
    note: 'Forever grateful for your patience & guidance at LPU ✨',
    ink: '#bae6fd',
    signatureData: null,
    timestamp: 'Dec 09, 2026',
  },
];

const INK_COLORS = [
  { label: 'Gold', value: '#fbbf24' },
  { label: 'Frost', value: '#bae6fd' },
  { label: 'Rose', value: '#fbcfe8' },
  { label: 'White', value: '#f8fafc' },
];

export default function AutographBoard() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [inkColor, setInkColor] = useState('#fbbf24');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [autographs, setAutographs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_AUTOGRAPHS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(autographs));
    } catch {
      // Ignore storage errors
    }
  }, [autographs]);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startStroke = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    const ctx = canvas.getContext('2d');
    const pt = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const moveStroke = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const endStroke = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedNote = note.trim();
    if (!trimmedName && !hasDrawn) return;

    let signatureData = null;
    if (hasDrawn && canvasRef.current) {
      signatureData = canvasRef.current.toDataURL('image/png');
    }

    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmedName || 'React252 Student',
      note: trimmedNote || 'Wishing you the very best, Ma’am! ❤️',
      ink: inkColor,
      signatureData,
      timestamp: 'Dec 09, 2026',
    };

    setAutographs((prev) => [newEntry, ...prev]);
    setName('');
    setNote('');
    clearCanvas();
  };

  return (
    <div className="autograph-section">
      <div className="autograph-header">
        <span className="autograph-badge font-mono">
          <PenTool size={14} />
          <span>CLASSROOM AUTOGRAPH BOARD · LEAVE YOUR SIGNATURE</span>
        </span>
      </div>

      <div className="autograph-layout">
        {/* Signing Pad Form */}
        <form onSubmit={handleSubmit} className="autograph-form-card">
          <div className="autograph-pad-topbar">
            <span className="font-mono pad-label">DRAW SIGNATURE &amp; PRESS ENTER</span>
            <div className="ink-picker">
              {INK_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setInkColor(c.value)}
                  className={`ink-swatch ${inkColor === c.value ? 'is-selected' : ''}`}
                  style={{ backgroundColor: c.value }}
                  title={`${c.label} ink`}
                  aria-label={`Select ${c.label} ink`}
                />
              ))}
              <button
                type="button"
                onClick={clearCanvas}
                className="pad-clear-btn font-mono"
                title="Clear signature pad"
              >
                <Eraser size={12} />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={520}
            height={160}
            onPointerDown={startStroke}
            onPointerMove={moveStroke}
            onPointerUp={endStroke}
            onPointerCancel={endStroke}
            className="autograph-canvas"
          />

          <div className="autograph-inputs">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name (press Enter to pin)"
              maxLength={48}
              className="autograph-input"
            />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Short message for Ma'am Anzah Basir (optional)"
              maxLength={120}
              className="autograph-input"
            />
          </div>

          <button type="submit" className="autograph-submit-btn">
            <Send size={15} />
            <span>Pin Autograph to Board</span>
          </button>
        </form>

        {/* Pinned Autographs Wall */}
        <div className="autograph-wall">
          <AnimatePresence initial={false}>
            {autographs.map((entry) => (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="autograph-card"
                style={{ borderColor: `${entry.ink}44` }}
              >
                {entry.signatureData ? (
                  <img
                    src={entry.signatureData}
                    alt={`${entry.name}'s signature`}
                    className="autograph-sig-img"
                  />
                ) : (
                  <div
                    className="autograph-sig-script font-serif"
                    style={{ color: entry.ink }}
                  >
                    {entry.name}
                  </div>
                )}

                <p className="autograph-card-note">&ldquo;{entry.note}&rdquo;</p>

                <div className="autograph-card-footer font-mono">
                  <span style={{ color: entry.ink }}>— {entry.name}</span>
                  <span>{entry.timestamp}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
