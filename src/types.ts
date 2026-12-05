export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  colors: ColorOption[];
}

export interface CartItem {
  /** Unique per product + colour + size, so the same variant merges into one line. */
  key: string;
  id: number;
  name: string;
  price: number;
  color: string;
  size: string;
  qty: number;
}

export type ModalState =
  | null
  | { type: 'product'; product: Product; color: string }
  | { type: 'checkout' };
