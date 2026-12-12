"use client";

// Shopping cart kept in the browser (localStorage). Same product with different names = separate lines.

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = {
  key: string;
  productId: string;
  name: string;
  image: string | null;
  /** Shekels per piece; null = price on request. */
  price: number | null;
  qty: number;
  /** Names to print/embroider (personalised products). */
  names: string;
};

type Cart = {
  lines: CartLine[];
  count: number;
  /** Null when some line has no price yet. */
  total: number | null;
  ready: boolean;
  add: (line: Omit<CartLine, "key">) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "alshami-cart-v1";
const CartCtx = createContext<Cart | null>(null);

export function useCart(): Cart {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart outside CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) setLines(saved);
    } catch {
      /* broken storage: start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((line: Omit<CartLine, "key">) => {
    const key = `${line.productId}|${line.names.trim()}`;
    setLines((cur) => {
      const found = cur.find((l) => l.key === key);
      if (found) return cur.map((l) => (l.key === key ? { ...l, qty: Math.min(99, l.qty + line.qty) } : l));
      return [...cur, { ...line, names: line.names.trim(), key }];
    });
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((cur) => cur.map((l) => (l.key === key ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)));
  }, []);
  const remove = useCallback((key: string) => setLines((cur) => cur.filter((l) => l.key !== key)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<Cart>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.some((l) => l.price == null) ? null : lines.reduce((n, l) => n + (l.price ?? 0) * l.qty, 0);
    return { lines, count, total, ready, add, setQty, remove, clear };
  }, [lines, ready, add, setQty, remove, clear]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
