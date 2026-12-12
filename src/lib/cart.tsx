import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Diamond } from '@/lib/types';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (diamond: Diamond) => void;
  remove: (stockId: string) => void;
  clear: () => void;
  has: (stockId: string) => boolean;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'mld-cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable
    }
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      add: (diamond) =>
        setItems((prev) =>
          prev.some((i) => i.diamond.stock_id === diamond.stock_id)
            ? prev
            : [...prev, { diamond, addedAt: Date.now() }],
        ),
      remove: (stockId) =>
        setItems((prev) => prev.filter((i) => i.diamond.stock_id !== stockId)),
      clear: () => setItems([]),
      has: (stockId) => items.some((i) => i.diamond.stock_id === stockId),
      total: items.reduce((sum, i) => sum + i.diamond.price_eur, 0),
      count: items.length,
    }),
    [items, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
