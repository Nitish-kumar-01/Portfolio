import { useEffect, useRef } from 'react';
import { useTheme } from '../context/useTheme';
import { THEMES } from '../context/themeStore';

export default function PixelGridBackdrop() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const themeObj = THEMES.find((t) => t.id === theme) || THEMES[0];
    const color = themeObj.swatch;

    let animId = 0;
    let width = 0;
    let height = 0;
    const cellSize = 28;
    let dots = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let x = 14; x < width; x += cellSize) {
        for (let y = 14; y < height; y += cellSize) {
          if (Math.random() < 0.24) {
            dots.push({
              x,
              y,
              phase: Math.random() * Math.PI * 2,
              speed: 0.4 + Math.random() * 0.9,
              size: Math.random() > 0.7 ? 2.4 : 1.6,
            });
          }
        }
      }
    };

    const drawFrame = (timeMs) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const alpha = reducedMotion
          ? 0.14
          : 0.06 + 0.18 * (0.5 + 0.5 * Math.sin(t * d.speed + d.phase));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-d.size / 2, -d.size / 2, d.size, d.size);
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
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-75" />
      <div
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full blur-3xl opacity-20"
        style={{ background: 'var(--accent-primary)' }}
      />
      <div
        className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl opacity-15"
        style={{ background: 'var(--accent-emerald)' }}
      />
    </div>
  );
}
