import { useState } from 'react';
import clsx from 'clsx';
import Section from './Section';
import ColorSwatches from './ColorSwatches';
import { Button } from './Button';
import { useShop } from '../context/ShopContext';
import { DEFAULT_SIZE, FEATURED_PRODUCT, SIZES } from '../data/products';
import { formatINR } from '../lib/format';

const qtyButton =
  'h-11 w-11 cursor-pointer border border-[#444] bg-[#111] text-[1.2rem] text-white';

export default function ProductSection() {
  const { addItem, buyNow } = useShop();
  const product = FEATURED_PRODUCT;

  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<number>(DEFAULT_SIZE);
  const [qty, setQty] = useState(1);

  const sizeLabel = `UK ${size}`;

  return (
    <Section id="product" variant="tall" video={{ src: '/videos/video-05-product.mp4' }} shade="left">
      <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div>
          <h2 data-reveal className="text-band">
            Not just a shoe.
            <br />
            <span className="text-accent">A statement.</span>
          </h2>
          <p data-reveal className="my-[.8rem] max-w-[400px] text-[.9rem]">
            Meet the signature SOLEVERSE sneaker, where futuristic aesthetics meet premium everyday
            performance.
          </p>

          <b>{product.name}</b>{' '}
          <span className="my-[6px] ml-[10px] inline-block font-display text-[1.3rem] font-extrabold text-accent">
            {formatINR(product.price)}
          </span>
          <p className="text-[.8rem]">{color}</p>

          <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} className="my-[10px]" />

          <div role="radiogroup" aria-label="Size" className="my-[10px] flex flex-wrap gap-2">
            {SIZES.map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={n === size}
                onClick={() => setSize(n)}
                className={clsx(
                  'min-h-[44px] min-w-[48px] cursor-pointer border',
                  n === size
                    ? 'border-accent bg-accent text-black'
                    : 'border-[#444] bg-[#111] text-white',
                )}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-3">
            <button
              type="button"
              aria-label="Less"
              className={qtyButton}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <b aria-live="polite">{qty}</b>
            <button
              type="button"
              aria-label="More"
              className={qtyButton}
              onClick={() => setQty((q) => Math.min(10, q + 1))}
            >
              +
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-4">
            <Button onClick={() => addItem(product, color, sizeLabel, qty)}>Add to Cart</Button>
            <Button variant="outline" onClick={() => buyNow(product, color, sizeLabel, qty)}>
              Buy Now
            </Button>
          </div>
        </div>

        <div className="hidden md:block" />
      </div>
    </Section>
  );
}
