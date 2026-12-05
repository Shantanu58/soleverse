import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'SOLEVERSE SHADOW',
    price: 3999,
    colors: [
      { name: 'Black / Orange', hex: '#151515' },
      { name: 'Grey / Orange', hex: '#777777' },
    ],
  },
  {
    id: 2,
    name: 'SOLEVERSE CLOUD',
    price: 4499,
    colors: [
      { name: 'White / Grey', hex: '#f2f2f2' },
      { name: 'Cream / Grey', hex: '#e0d5bd' },
    ],
  },
  {
    id: 3,
    name: 'SOLEVERSE FLAME',
    price: 4999,
    colors: [
      { name: 'Orange / Black', hex: '#FF6A00' },
      { name: 'Black / Orange', hex: '#151515' },
    ],
  },
];

/** The signature sneaker shown in the "Not just a shoe" section. */
export const FEATURED_PRODUCT: Product = PRODUCTS[2];

export const SIZES = [6, 7, 8, 9, 10, 11] as const;
export const DEFAULT_SIZE = 8;
export const DEFAULT_CART_SIZE = 'UK 8';
