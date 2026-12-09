import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * September — Spring / Cherry Blossoms
 * Soft organic petals floating with wind currents and reacting subtly to scroll speed.
 */
export default function BlossomEffect({ isActive }) {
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

    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(3.5, scrollBoost + delta * 0.025);
    };

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const colors = [
      'rgba(255, 198, 214,',
      'rgba(255, 222, 232,',
      'rgba(248, 174, 198,',
      'rgba(255, 240, 244,',
    ];

    const count = Math.min(48, Math.floor(width / 28));
    const petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 7 + 5,
      vx: Math.random() * 0.7 + 0.25,
      vy: Math.random() * 0.9 + 0.55,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.028,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.45 + 0.35,
      color: colors[i % colors.length],
    }));

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const flutter = 0.65 + 0.35 * Math.sin(p.swayPhase);
      ctx.scale(1, flutter);

      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.9,
        -p.size * 0.6,
        p.size * 0.95,
        p.size * 0.7,
        0,
        p.size
      );
      ctx.bezierCurveTo(
        -p.size * 0.95,
        p.size * 0.7,
        -p.size * 0.9,
        -p.size * 0.6,
        0,
        -p.size
      );
      ctx.fillStyle = `${p.color} ${p.alpha})`;
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      scrollBoost *= 0.94;

      for (const p of petals) {
        p.swayPhase += 0.025;
        p.angle += p.spin + scrollBoost * 0.008;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55 + scrollBoost * 0.45;
        p.y += p.vy + scrollBoost * 0.3;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) {
          p.x = -20;
        }

        drawPetal(p);
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [isActive, reducedMotion]);

  return (
    <div className={`season-effect-layer ${isActive ? 'is-active' : ''}`} aria-hidden="true">
      <canvas ref={canvasRef} className="season-canvas" />
    </div>
  );
}
