import { useEffect, useRef } from 'react';
import { useTheme } from '../context/useTheme';

export default function PixelGridBackdrop() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const styles = getComputedStyle(document.documentElement);
    const pixelColor = styles.getPropertyValue('--pixel-color').trim() || '#b497cf';

    let animId = 0;
    let width = 0;
    let height = 0;
    const cellSize = 20;
    let diamonds = [];
    const ripples = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      diamonds = [];
      for (let x = 10; x < width; x += cellSize) {
        for (let y = 10; y < height; y += cellSize) {
          if (Math.random() < 0.3) {
            const dx = (x - width / 2) / (width / 2 || 1);
            const dy = (y - height / 2) / (height / 2 || 1);
            const edgeFactor = Math.max(0.15, 1 - Math.hypot(dx, dy) * 0.4);
            diamonds.push({
              x,
              y,
              phase: Math.random() * Math.PI * 2,
              speed: 0.6 + Math.random() * 0.8,
              size: 2.5 + Math.random() * 3,
              edgeFactor,
            });
          }
        }
      }
    };

    const handlePointerDown = (e) => {
      if (reducedMotion) return;
      ripples.push({ x: e.clientX, y: e.clientY, birth: performance.now() });
      if (ripples.length > 4) ripples.shift();
    };

    const drawFrame = (timeMs) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        if (timeMs - ripples[r].birth > 1800) ripples.splice(r, 1);
      }

      for (let i = 0; i < diamonds.length; i += 1) {
        const d = diamonds[i];
        let alpha = reducedMotion
          ? 0.14 * d.edgeFactor
          : (0.05 + 0.16 * (0.5 + 0.5 * Math.sin(t * d.speed + d.phase))) * d.edgeFactor;

        let scale = 1;
        for (let r = 0; r < ripples.length; r += 1) {
          const age = (timeMs - ripples[r].birth) * 0.001;
          const radius = age * 380;
          const dist = Math.hypot(d.x - ripples[r].x, d.y - ripples[r].y);
          const band = Math.abs(dist - radius);
          if (band < 48) {
            const boost = (1 - band / 48) * Math.max(0, 1 - age / 1.8);
            alpha = Math.min(0.7, alpha + boost * 0.45);
            scale = 1 + boost * 0.6;
          }
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = pixelColor;
        const s = d.size * scale;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion && !document.hidden) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      animId = window.requestAnimationFrame(drawFrame);
    }

    const onVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        window.cancelAnimationFrame(animId);
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
