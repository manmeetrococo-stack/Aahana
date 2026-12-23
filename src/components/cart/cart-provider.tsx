"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { products, type Product } from "@/lib/products";

export type CartItem = {
  slug: string;
  quantity: number;
  size?: string;
};

export type CartLine = CartItem & {
  product: Product;
  lineTotal: number;
};

type CartContextValue = {
  items: CartItem[];
  lines: CartLine[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  addItem: (product: Product, quantity?: number, size?: string) => void;
  removeItem: (slug: string, size?: string) => void;
  updateQuantity: (slug: string, quantity: number, size?: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "aurelie-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);
const catalog = new Map(products.map((product) => [product.slug, product]));

function sanitizeItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();

  return raw.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const candidate = entry as Record<string, unknown>;
    const slug = candidate.slug;
    const quantity = candidate.quantity;
    const size = typeof candidate.size === "string" ? candidate.size : undefined;

    if (typeof slug !== "string" || !catalog.has(slug)) return [];
    if (typeof quantity !== "number" || !Number.isFinite(quantity)) return [];

    const rounded = Math.min(10, Math.max(1, Math.round(quantity)));
    const key = `${slug}::${size ?? ""}`;
    if (seen.has(key)) return [];
    seen.add(key);

    return [{ slug, quantity: rounded, size }];
  });
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(sanitizeItems(JSON.parse(stored)));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        setItems(sanitizeItems(JSON.parse(event.newValue)));
      } catch {
        setItems([]);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((product: Product, quantity = 1, size?: string) => {
    setItems((current) => {
      const index = current.findIndex(
        (item) => item.slug === product.slug && item.size === size
      );
      if (index === -1) {
        return [
          ...current,
          { slug: product.slug, quantity: Math.min(10, quantity), size },
        ];
      }
      const next = [...current];
      next[index] = {
        ...next[index],
        quantity: Math.min(10, next[index].quantity + quantity),
      };
      return next;
    });
  }, []);

  const removeItem = useCallback((slug: string, size?: string) => {
    setItems((current) =>
      current.filter((item) => !(item.slug === slug && item.size === size))
    );
  }, []);

  const updateQuantity = useCallback(
    (slug: string, quantity: number, size?: string) => {
      if (quantity < 1) {
        setItems((current) =>
          current.filter((item) => !(item.slug === slug && item.size === size))
        );
        return;
      }
      setItems((current) =>
        current.map((item) =>
          item.slug === slug && item.size === size
            ? { ...item, quantity: Math.min(10, quantity) }
            : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = items.flatMap((item) => {
      const product = catalog.get(item.slug);
      if (!product) return [];
      return [{ ...item, product, lineTotal: product.price * item.quantity }];
    });
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = lines.reduce((total, line) => total + line.lineTotal, 0);

    return {
      items,
      lines,
      count,
      subtotal,
      hydrated,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [
    items,
    hydrated,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
