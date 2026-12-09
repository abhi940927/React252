import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Scroll-driven shooting star & stardust trail that glides across the sky as the user scrolls.
 */
export default function ScrollStarEffect() {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let lastScrollY = window.scrollY;
    let targetProgress = 0;
    let currentProgress = 0;
    let velocity = 0;
    const trail = [];

    const updateScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = docH > 0 ? window.scrollY / docH : 0;
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      velocity = Math.min(1, velocity + delta * 0.015);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      currentProgress += (targetProgress - currentProgress) * 0.08;
      velocity *= 0.92;

      // Graceful curved trajectory across the viewport as scroll progresses
      const starX = width * (0.12 + currentProgress * 0.76);
      const starY =
        height * (0.18 + Math.sin(currentProgress * Math.PI * 2.5) * 0.14 + currentProgress * 0.45);

      // Spawn glowing stardust trail particles while scrolling
      if (velocity > 0.04) {
        const spawnCount = velocity > 0.35 ? 2 : 1;
        for (let i = 0; i < spawnCount; i++) {
          trail.push({
            x: starX + (Math.random() - 0.5) * 6,
            y: starY + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6 + 0.15,
            r: Math.random() * 2.2 + 0.8,
            alpha: Math.min(0.9, 0.4 + velocity * 0.5),
          });
        }
      }

      // Draw & fade trail particles
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.022;
        if (p.alpha <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${p.alpha})`;
        ctx.fill();
      }

      // Outer star halo
      const haloRadius = 18 + velocity * 14;
      const halo = ctx.createRadialGradient(starX, starY, 0, starX, starY, haloRadius);
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      halo.addColorStop(0.3, 'rgba(253, 224, 71, 0.45)');
      halo.addColorStop(1, 'rgba(253, 224, 71, 0)');

      ctx.beginPath();
      ctx.arc(starX, starY, haloRadius, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      // 4-point star flare
      const flare = 9 + velocity * 7;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(starX - flare, starY);
      ctx.lineTo(starX + flare, starY);
      ctx.moveTo(starX, starY - flare);
      ctx.lineTo(starX, starY + flare);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
}
