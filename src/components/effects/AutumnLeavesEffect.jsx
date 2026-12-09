import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * October — Autumn
 * Golden, amber, and copper leaves drifting naturally in warm autumn wind gusts.
 */
export default function AutumnLeavesEffect({ isActive }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!isActive || reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const palette = [
      'rgba(229, 169, 76,',
      'rgba(217, 119, 54,',
      'rgba(196, 86, 48,',
      'rgba(242, 193, 102,',
    ];

    const count = Math.min(36, Math.floor(width / 36));
    const leaves = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 7,
      vx: Math.random() * 0.8 + 0.3,
      vy: Math.random() * 1.1 + 0.65,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.022,
      sway: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.35,
      color: palette[i % palette.length],
    }));

    let windTime = 0;

    const drawLeaf = (l) => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.angle);
      const tilt = 0.6 + 0.4 * Math.cos(l.sway);
      ctx.scale(1, tilt);

      ctx.beginPath();
      ctx.moveTo(0, -l.size);
      ctx.quadraticCurveTo(l.size * 0.85, -l.size * 0.2, 0, l.size);
      ctx.quadraticCurveTo(-l.size * 0.85, -l.size * 0.2, 0, -l.size);
      ctx.fillStyle = `${l.color} ${l.alpha})`;
      ctx.fill();

      // Subtle central vein
      ctx.beginPath();
      ctx.moveTo(0, -l.size * 0.8);
      ctx.lineTo(0, l.size * 0.85);
      ctx.strokeStyle = `rgba(90, 35, 15, ${l.alpha * 0.45})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      windTime += 0.012;
      const gust = Math.sin(windTime) * 0.55;

      for (const l of leaves) {
        l.sway += 0.022;
        l.angle += l.spin;
        l.x += l.vx + gust + Math.sin(l.sway) * 0.7;
        l.y += l.vy;

        if (l.y > height + 24) {
          l.y = -24;
          l.x = Math.random() * width;
        }
        if (l.x > width + 24) l.x = -24;
        if (l.x < -24) l.x = width + 24;

        drawLeaf(l);
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [isActive, reducedMotion]);

  return (
    <div className={`season-effect-layer ${isActive ? 'is-active' : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className="season-canvas" />
    </div>
  );
}
