import { useEffect, useState } from 'react';
import clsx from 'clsx';

type Phase = 'show' | 'fade' | 'gone';

export default function Loader() {
  const [phase, setPhase] = useState<Phase>('show');

  // Fade out shortly after the page has loaded; hard fail-safe after 2.5s.
  useEffect(() => {
    let fadeTimer: number | undefined;
    const startFade = () => {
      fadeTimer = window.setTimeout(() => setPhase((p) => (p === 'show' ? 'fade' : p)), 400);
    };

    if (document.readyState === 'complete') startFade();
    else window.addEventListener('load', startFade, { once: true });

    const failSafe = window.setTimeout(() => setPhase('gone'), 2500);

    return () => {
      window.removeEventListener('load', startFade);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(failSafe);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'fade') return;
    const t = window.setTimeout(() => setPhase('gone'), 600);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden
      className={clsx(
        'fixed inset-0 z-[200] grid place-items-center bg-bg font-display text-[2rem] font-extrabold italic tracking-[.2em] transition-opacity duration-[600ms]',
        phase === 'fade' && 'pointer-events-none opacity-0',
      )}
    >
      <span className="animate-load-pulse">SOLEVERSE</span>
    </div>
  );
}
