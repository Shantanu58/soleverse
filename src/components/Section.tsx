import type { ReactNode } from 'react';
import clsx from 'clsx';
import BackgroundVideo, { type VideoFade } from './BackgroundVideo';
import Shade from './Shade';

type Variant = 'hero' | 'band' | 'tall' | 'plain';

/**
 * hero  – full-viewport opener
 * band  – video band (auto height on mobile, clamped on desktop)
 * tall  – same as band, a bit taller
 * plain – no fixed height; pass padding via className
 */
const VARIANT_CLASS: Record<Variant, string> = {
  hero: 'min-h-screen px-[6vw] pb-[70px] pt-[120px]',
  band: 'px-[5vw] py-[70px] md:h-[clamp(420px,82vh,740px)] md:px-[6vw] md:py-0',
  tall: 'px-[5vw] py-[70px] md:h-[clamp(460px,86vh,780px)] md:px-[6vw] md:py-0',
  plain: '',
};

interface Props {
  id: string;
  variant?: Variant;
  className?: string;
  video?: { src: string; eager?: boolean; fade?: VideoFade };
  shade?: 'left' | 'right';
  children: ReactNode;
}

export default function Section({ id, variant = 'band', className, video, shade, children }: Props) {
  return (
    <section
      id={id}
      className={clsx('relative flex flex-col justify-center overflow-hidden', VARIANT_CLASS[variant], className)}
    >
      {video && <BackgroundVideo {...video} />}
      {shade && <Shade variant={shade} />}
      {children}
    </section>
  );
}
