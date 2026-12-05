import clsx from 'clsx';

export type ShadeVariant = 'left' | 'right' | 'footer';

const VARIANT_CLASS: Record<ShadeVariant, string> = {
  left: 'bg-[linear-gradient(90deg,#050505d9,#05050566_45%,transparent_78%)]',
  right: 'bg-[linear-gradient(270deg,#050505d9,#05050566_45%,transparent_78%)]',
  footer: 'bg-[linear-gradient(#050505b0,#050505e6)]',
};

/** Dark gradient between the background video and the text above it. */
export default function Shade({ variant }: { variant: ShadeVariant }) {
  return <div aria-hidden className={clsx('absolute inset-0 -z-10', VARIANT_CLASS[variant])} />;
}
