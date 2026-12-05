import { useState } from 'react';
import type { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { DEFAULT_CART_SIZE } from '../data/products';
import { formatINR } from '../lib/format';
import { Button } from './Button';
import ColorSwatches from './ColorSwatches';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, showProduct } = useShop();
  const [color, setColor] = useState(product.colors[0].name);

  return (
    <article
      data-reveal
      className="relative rounded-[14px] border border-[#333] bg-[#0a0a0acc] p-4 backdrop-blur-[6px] transition-all duration-[350ms] hover:-translate-y-[10px] hover:border-accent hover:shadow-[0_20px_50px_#FF6A0033]"
    >
      <h3 className="text-[.8rem]">{product.name}</h3>
      <p className="mb-[2px] mt-[6px] text-[.8rem] text-[#ccc]">{color}</p>
      <div className="my-[6px] font-display text-base font-extrabold text-accent">
        {formatINR(product.price)}
      </div>
      <ColorSwatches
        colors={product.colors}
        selected={color}
        onSelect={setColor}
        size="sm"
        className="my-2"
      />
      <div className="mt-2 flex flex-nowrap gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => showProduct(product, color)}
        >
          View Product
        </Button>
        <Button
          size="sm"
          className="flex-1"
          onClick={() => addItem(product, color, DEFAULT_CART_SIZE, 1)}
        >
          Add to Cart
        </Button>
      </div>
    </article>
  );
}
