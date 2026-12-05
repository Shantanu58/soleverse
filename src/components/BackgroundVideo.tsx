import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

export type VideoFade = 'both' | 'bottom' | 'top';

const FADE_CLASS: Record<VideoFade, string> = {
  both: 'mask-fade',
  bottom: 'mask-fade-bottom',
  top: 'mask-fade-top',
};

interface Props {
  src: string;
  /** Load immediately (hero). Otherwise the file is only requested once it nears the viewport. */
  eager?: boolean;
  fade?: VideoFade;
}

export default function BackgroundVideo({ src, eager = false, fade = 'both' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(eager);
  const [failed, setFailed] = useState(false);

  // Track visibility (200px look-ahead, like the original).
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true; // React doesn't reliably reflect the `muted` prop to the DOM attribute
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '200px',
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // First time it's near the viewport, start loading the file.
  useEffect(() => {
    if (inView) setLoaded(true);
  }, [inView]);

  // Play while visible, pause while off-screen.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && loaded) video.play().catch(() => {});
    else video.pause();
  }, [inView, loaded]);

  return (
    <video
      ref={ref}
      src={loaded ? src : undefined}
      muted
      loop
      playsInline
      autoPlay={eager}
      preload={eager ? 'auto' : 'none'}
      aria-hidden
      onError={() => {
        console.warn(`[SOLEVERSE] Could not load video: ${src} – is the file in public/videos/?`);
        setFailed(true);
      }}
      className={clsx(
        'absolute inset-0 -z-20 h-full w-full object-cover',
        FADE_CLASS[fade],
        failed && 'bg-[radial-gradient(circle_at_70%_40%,#FF6A0066,#050505_65%)]',
      )}
    />
  );
}