import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, ModalState, Product } from '../types';

const STORAGE_KEY = 'sv_cart';

/* ───────── cart reducer ───────── */

type CartAction =
  | { type: 'add'; item: CartItem }
  | { type: 'inc'; key: string }
  | { type: 'dec'; key: string }
  | { type: 'remove'; key: string };

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const existing = items.find((i) => i.key === action.item.key);
      return existing
        ? items.map((i) => (i.key === existing.key ? { ...i, qty: i.qty + action.item.qty } : i))
        : [...items, action.item];
    }
    case 'inc':
      return items.map((i) => (i.key === action.key ? { ...i, qty: i.qty + 1 } : i));
    case 'dec':
      return items.map((i) => (i.key === action.key ? { ...i, qty: Math.max(1, i.qty - 1) } : i));
    case 'remove':
      return items.filter((i) => i.key !== action.key);
  }
}

function loadCart(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

/* ───────── context ───────── */

interface ShopContextValue {
  items: CartItem[];
  totalQty: number;
  subtotal: number;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  addItem: (product: Product, color: string, size: string, qty: number) => void;
  buyNow: (product: Product, color: string, size: string, qty: number) => void;
  increase: (key: string) => void;
  decrease: (key: string) => void;
  remove: (key: string) => void;

  modal: ModalState;
  showProduct: (product: Product, color: string) => void;
  startCheckout: () => void;
  closeModal: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [] as CartItem[], loadCart);
  const [isCartOpen, setCartOpen] = useState(false);
  const [modal, setModal] = useState<ModalState>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable (private mode, quota) – cart just won't persist */
    }
  }, [items]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeModal = useCallback(() => setModal(null), []);

  const add = useCallback((product: Product, color: string, size: string, qty: number) => {
    dispatch({
      type: 'add',
      item: {
        key: `${product.id}${color}${size}`,
        id: product.id,
        name: product.name,
        price: product.price,
        color,
        size,
        qty,
      },
    });
  }, []);

  const addItem = useCallback<ShopContextValue['addItem']>(
    (product, color, size, qty) => {
      add(product, color, size, qty);
      setCartOpen(true);
    },
    [add],
  );

  const buyNow = useCallback<ShopContextValue['buyNow']>(
    (product, color, size, qty) => {
      add(product, color, size, qty);
      setCartOpen(false);
      setModal({ type: 'checkout' });
    },
    [add],
  );

  const startCheckout = useCallback(() => {
    if (items.length === 0) return;
    setCartOpen(false);
    setModal({ type: 'checkout' });
  }, [items.length]);

  const showProduct = useCallback(
    (product: Product, color: string) => setModal({ type: 'product', product, color }),
    [],
  );

  const value = useMemo<ShopContextValue>(
    () => ({
      items,
      totalQty: items.reduce((sum, i) => sum + i.qty, 0),
      subtotal: items.reduce((sum, i) => sum + i.price * i.qty, 0),
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      buyNow,
      increase: (key) => dispatch({ type: 'inc', key }),
      decrease: (key) => dispatch({ type: 'dec', key }),
      remove: (key) => dispatch({ type: 'remove', key }),
      modal,
      showProduct,
      startCheckout,
      closeModal,
    }),
    [items, isCartOpen, openCart, closeCart, addItem, buyNow, modal, showProduct, startCheckout, closeModal],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside <ShopProvider>');
  return ctx;
}
