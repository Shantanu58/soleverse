import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Fade/slide-up reveal for every `[data-reveal]` element, plus a staggered
 * slide-in for `[data-label]` items inside `[data-labels]`.
 */
export function useScrollReveal(disabled: boolean) {
  useEffect(() => {
    if (disabled) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          // Hand the transform back to CSS afterwards so hover lifts still work.
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        });
      });

      gsap.from('[data-label]', {
        x: 40,
        opacity: 0,
        stagger: 0.18,
        scrollTrigger: { trigger: '[data-labels]', start: 'top 85%' },
      });
    });

    return () => ctx.revert();
  }, [disabled]);
}
