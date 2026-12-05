import { useEffect, useRef, useState } from 'react';

/**
 * Drives the navbar: solid background after 60px, hides while scrolling down
 * past 120px (unless the mobile menu is open), reappears on scroll up.
 */
export function useNavScroll(menuOpen: boolean) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setHidden(y > lastY.current && y > 120 && !menuOpen);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  return { scrolled, hidden };
}
