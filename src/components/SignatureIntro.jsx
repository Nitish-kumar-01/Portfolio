import { useEffect, useState } from 'react';

export default function SignatureIntro() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    if (window.sessionStorage.getItem('nk-intro-seen') === '1') return 'done';
    return 'playing';
  });

  useEffect(() => {
    if (phase === 'done') return undefined;

    const fadeTimer = setTimeout(() => {
      setPhase('fading');
    }, 2200);

    const doneTimer = setTimeout(() => {
      window.sessionStorage.setItem('nk-intro-seen', '1');
      setPhase('done');
    }, 2750);

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.sessionStorage.setItem('nk-intro-seen', '1');
        setPhase('done');
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase]);

  if (phase === 'done') return null;

  const dismiss = () => {
    window.sessionStorage.setItem('nk-intro-seen', '1');
    setPhase('done');
  };

  return (
    <div
      role="status"
      aria-label="Welcome to D4rk_Void world"
      onClick={dismiss}
      className={`fixed inset-0 z-[9999] flex cursor-pointer select-none flex-col items-center justify-center px-6 backdrop-blur-sm transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'rgba(22, 24, 33, 0.92)' }}
    >
      <div className="flex w-full max-w-md flex-col items-center">
        {/* Handwritten SVG Signature for "Nitish" */}
        <svg
          viewBox="0 0 420 140"
          className="w-full max-w-[360px] overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* N */}
          <path
            pathLength="100"
            d="M 48 98 C 54 68, 64 40, 72 26 C 75 44, 102 82, 114 96 C 122 72, 130 46, 138 24"
            stroke="var(--tn-blue)"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sig-stroke sig-1"
          />
          {/* i (1) + t + i (2) + s + h */}
          <path
            pathLength="100"
            d="M 156 60 C 154 78, 152 94, 160 94 C 170 94, 182 62, 190 26 C 186 58, 184 94, 194 94 C 204 94, 214 76, 220 60 C 218 78, 217 94, 226 94 C 236 94, 246 70, 256 60 C 266 56, 274 62, 266 68 C 254 76, 274 82, 272 92 C 270 100, 252 100, 248 94 C 266 94, 294 56, 304 22 C 298 56, 294 96, 296 96 C 304 72, 322 58, 330 62 C 338 66, 330 94, 342 94 C 350 94, 358 88, 366 82"
            stroke="var(--tn-blue)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sig-stroke sig-2"
          />
          {/* t crossbar */}
          <path
            pathLength="100"
            d="M 170 50 C 186 48, 200 46, 214 45"
            stroke="var(--tn-blue)"
            strokeWidth="3"
            strokeLinecap="round"
            className="sig-stroke sig-3"
          />
          {/* i dots */}
          <path
            pathLength="100"
            d="M 158 40 L 160 40"
            stroke="var(--tn-cyan)"
            strokeWidth="4.6"
            strokeLinecap="round"
            className="sig-stroke sig-4"
          />
          <path
            pathLength="100"
            d="M 222 40 L 224 40"
            stroke="var(--tn-cyan)"
            strokeWidth="4.6"
            strokeLinecap="round"
            className="sig-stroke sig-4"
          />
          {/* Signature underline swoosh */}
          <path
            pathLength="100"
            d="M 102 118 C 175 112, 260 112, 348 115"
            stroke="var(--tn-blue)"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="sig-stroke sig-5"
          />
        </svg>

        {/* Small animated tagline */}
        <p className="sig-tagline mt-3 font-mono text-xs tracking-[0.22em] text-muted sm:text-sm">
          welcome to{' '}
          <span className="font-bold" style={{ color: 'var(--tn-purple)' }}>
            D4rk_Void
          </span>{' '}
          world
        </p>

        <span className="mt-6 font-mono text-[10px] uppercase tracking-widest text-subtle opacity-60">
          Click anywhere to skip
        </span>
      </div>
    </div>
  );
}
