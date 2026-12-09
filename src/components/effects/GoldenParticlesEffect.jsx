import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * November — Golden Autumn / Sunset
 * Warm floating golden dust motes & bokeh orbs drifting through angled sunlight rays.
 */
export default function GoldenParticlesEffect({ isActive }) {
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

    const count = Math.min(56, Math.floor(width / 22));
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.8 + 0.9,
      vy: -(Math.random() * 0.32 + 0.1),
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: Math.random() * 0.48 + 0.16,
      isBokeh: Math.random() > 0.82,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.phase += 0.02;
        m.x += m.vx + Math.sin(m.phase * 0.6) * 0.15;
        m.y += m.vy;

        if (m.y < -15) {
          m.y = height + 15;
          m.x = Math.random() * width;
        }
        if (m.x < -15) m.x = width + 15;
        if (m.x > width + 15) m.x = -15;

        const alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(m.phase));

        if (m.isBokeh) {
          const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.5);
          grad.addColorStop(0, `rgba(255, 215, 130, ${alpha * 0.65})`);
          grad.addColorStop(1, 'rgba(255, 215, 130, 0)');
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 218, 140, ${alpha})`;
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
      <div className="golden-sun-rays" />
      <canvas ref={canvasRef} className="season-canvas" />
    </div>
  );
}
