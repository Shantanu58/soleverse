import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'outline';
export type ButtonSize = 'md' | 'sm';

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra?: string) {
  return clsx(
    'inline-flex cursor-pointer items-center justify-center rounded-[40px] border font-semibold not-italic uppercase no-underline',
    'transition duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_0_30px_#FF6A00]',
    size === 'md'
      ? 'min-h-12 px-[30px] py-[15px] text-[.85rem] tracking-[.12em]'
      : 'min-h-10 px-[6px] py-[10px] text-[.62rem] tracking-[.06em]',
    variant === 'primary'
      ? 'border-accent bg-accent text-black'
      : 'border-white bg-transparent text-white hover:border-accent hover:bg-accent hover:text-black',
    extra,
  );
}

/** Square-ish icon buttons used in the navbar and the cart drawer header. */
export const iconButtonClass =
  'relative min-h-[44px] min-w-[44px] cursor-pointer border-0 bg-transparent text-[1.3rem] text-white';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClass(variant, size, className)} {...rest} />;
}
