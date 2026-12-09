import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * August — Monsoon / Rain
 * Renders multi-layered falling raindrops, subtle bottom mist splashes,
 * and realistic water droplets resting/trickling on a glass overlay.
 */
export default function RainEffect({ isActive }) {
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

    const dropCount = Math.min(130, Math.floor(width / 10));
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * (width + 160) - 80,
      y: Math.random() * height,
      len: Math.random() * 22 + 12,
      speed: Math.random() * 9 + 11,
      opacity: Math.random() * 0.28 + 0.08,
      width: Math.random() * 1.1 + 0.5,
    }));

    // Water droplets on glass overlay
    const glassCount = Math.min(34, Math.floor(width / 42));
    const glassDrops = Array.from({ length: glassCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3.2 + 1.4,
      trickleSpeed: Math.random() > 0.68 ? Math.random() * 0.45 + 0.15 : 0,
      alpha: Math.random() * 0.35 + 0.18,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Falling rain streaks (slight monsoon angle)
      for (const d of drops) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.14, d.y + d.len);
        ctx.strokeStyle = `rgba(180, 214, 240, ${d.opacity})`;
        ctx.lineWidth = d.width;
        ctx.lineCap = 'round';
        ctx.stroke();

        d.x -= d.speed * 0.14;
        d.y += d.speed;

        if (d.y > height + 30) {
          d.y = -30;
          d.x = Math.random() * (width + 160) - 40;
        }
      }

      // Glass surface water droplets with subtle specular highlight
      for (const g of glassDrops) {
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 232, 250, ${g.alpha * 0.42})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(235, 246, 255, ${g.alpha * 0.6})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();

        // Specular glint
        ctx.beginPath();
        ctx.arc(g.x - g.r * 0.32, g.y - g.r * 0.32, g.r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${g.alpha * 0.9})`;
        ctx.fill();

        if (g.trickleSpeed > 0) {
          g.y += g.trickleSpeed;
          g.x += Math.sin(g.y * 0.03) * 0.15;
          if (g.y > height + 10) {
            g.y = -10;
            g.x = Math.random() * width;
          }
        }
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
      <div className="rain-glass-overlay" />
      <canvas ref={canvasRef} className="season-canvas" />
    </div>
  );
}
