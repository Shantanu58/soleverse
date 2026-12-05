import clsx from 'clsx';
import type { ColorOption } from '../types';

interface Props {
  colors: ColorOption[];
  selected: string;
  onSelect: (name: string) => void;
  size?: 'sm' | 'md';
  className?: string;
}

export default function ColorSwatches({ colors, selected, onSelect, size = 'md', className }: Props) {
  return (
    <div role="radiogroup" aria-label="Colour" className={clsx('flex gap-2', className)}>
      {colors.map((c) => {
        const on = c.name === selected;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={c.name}
            title={c.name}
            onClick={() => onSelect(c.name)}
            style={{ backgroundColor: c.hex }}
            className={clsx(
              'cursor-pointer rounded-full border-2',
              size === 'sm' ? 'h-5 w-5' : 'h-6 w-6',
              on ? 'border-white shadow-[0_0_10px_#FF6A00]' : 'border-[#555]',
            )}
          />
        );
      })}
    </div>
  );
}
