import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * December 09 — Winter / Snowfall
 * Multi-layered cinematic slow-motion snowfall with varied sizes, depths,
 * gentle horizontal sway, and soft glowing bokeh flakes.
 */
export default function SnowfallEffect({ isActive, celebrationBoost = 0 }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const boostRef = useRef(celebrationBoost);

  useEffect(() => {
    boostRef.current = celebrationBoost;
  }, [celebrationBoost]);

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

    const count = Math.min(110, Math.floor(width / 12));
    const flakes = Array.from({ length: count }, (_, i) => {
      const layer = i % 3; // 0: distant, 1: mid, 2: soft foreground
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: layer === 0 ? Math.random() * 1.2 + 0.6 : layer === 1 ? Math.random() * 2 + 1.3 : Math.random() * 3.2 + 2.2,
        vy: layer === 0 ? Math.random() * 0.4 + 0.25 : layer === 1 ? Math.random() * 0.65 + 0.45 : Math.random() * 0.9 + 0.65,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: layer === 0 ? 0.2 : layer === 1 ? 0.42 : 0.7,
        alpha: layer === 0 ? Math.random() * 0.3 + 0.2 : layer === 1 ? Math.random() * 0.4 + 0.35 : Math.random() * 0.35 + 0.25,
        isBokeh: layer === 2,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const speedMult = boostRef.current > 0 ? 1.45 : 1;

      for (const f of flakes) {
        f.swayPhase += 0.015;
        f.x += Math.sin(f.swayPhase) * f.swayAmp;
        f.y += f.vy * speedMult;

        if (f.y > height + 16) {
          f.y = -16;
          f.x = Math.random() * width;
        }
        if (f.x > width + 16) f.x = -16;
        if (f.x < -16) f.x = width + 16;

        if (f.isBokeh) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          grad.addColorStop(0, `rgba(240, 248, 255, ${f.alpha})`);
          grad.addColorStop(1, 'rgba(240, 248, 255, 0)');
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(242, 248, 255, ${f.alpha})`;
          ctx.fill();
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
      <div className="winter-ambient-lights" />
      <canvas ref={canvasRef} className="season-canvas" />
    </div>
  );
}
