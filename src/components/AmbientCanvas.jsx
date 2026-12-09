import { useEffect, useRef } from 'react';

/**
 * Subtle warm stardust & ember particle field with gentle mouse parallax.
 * Designed for cinematic depth without distracting from typography.
 */
export default function AmbientCanvas({ particleBoost = 0 }) {
  const canvasRef = useRef(null);
  const boostRef = useRef(particleBoost);

  useEffect(() => {
    boostRef.current = particleBoost;
  }, [particleBoost]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const count = Math.min(58, Math.floor((width * height) / 26000));
    const palette = [
      'rgba(229, 184, 105,', // warm gold
      'rgba(232, 125, 125,', // soft rose
      'rgba(245, 242, 235,', // ivory
      'rgba(97, 218, 251,',  // subtle react cyan
    ];

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.28 + 0.08),
      alpha: Math.random() * 0.45 + 0.12,
      color: palette[i % 10 === 0 ? 3 : i % 3],
      depth: Math.random() * 0.6 + 0.4,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      const offsetX = ((mouse.x - width / 2) / width) * 28;
      const offsetY = ((mouse.y - height / 2) / height) * 28;
      const speedMult = boostRef.current > 0 ? 1.8 : 1;

      for (const p of particles) {
        p.x += p.vx * speedMult;
        p.y += p.vy * speedMult;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const drawX = p.x + offsetX * p.depth;
        const drawY = p.y + offsetY * p.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.alpha})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
