"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  categoryLabel,
  products,
  type CategoryId,
  type Product,
} from "@/data/products";

export type CartLine = { id: string; qty: number };

type StoreContextValue = {
  query: string;
  setQuery: (value: string) => void;
  category: CategoryId | "all";
  setCategory: (value: CategoryId | "all") => void;
  filtered: Product[];
  cart: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  videoOpen: boolean;
  setVideoOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toast: string | null;
  subscribed: boolean;
  subscribe: (email: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("MaTraders-cart");
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed))
          setCart(parsed.filter((line) => line.qty > 0));
      }
    } catch {
      /* ignore broken local storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("MaTraders-cart", JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryOk = category === "all" || product.category === category;
      const nameOk =
        needle.length === 0 ||
        product.name.toLowerCase().includes(needle) ||
        categoryLabel[product.category].toLowerCase().includes(needle);
      return categoryOk && nameOk;
    });
  }, [query, category]);

  const add = useCallback((id: string) => {
    setCart((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...current, { id, qty: 1 }];
    });
    const product = products.find((item) => item.id === id);
    setToast(product ? `${product.name} added to cart` : "Added to cart");
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setCart((current) => {
      if (qty <= 0) return current.filter((line) => line.id !== id);
      return current.map((line) => (line.id === id ? { ...line, qty } : line));
    });
  }, []);

  const remove = useCallback((id: string) => {
    setCart((current) => current.filter((line) => line.id !== id));
  }, []);

  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = cart.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.id);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);

  const subscribe = useCallback((email: string) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setToast("Enter a valid email address");
      return;
    }
    setSubscribed(true);
    setToast("You are on the list");
  }, []);

  const value = useMemo(
    () => ({
      query,
      setQuery,
      category,
      setCategory,
      filtered,
      cart,
      count,
      subtotal,
      add,
      setQty,
      remove,
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      videoOpen,
      setVideoOpen,
      menuOpen,
      setMenuOpen,
      toast,
      subscribed,
      subscribe,
    }),
    [
      query,
      category,
      filtered,
      cart,
      count,
      subtotal,
      add,
      setQty,
      remove,
      cartOpen,
      searchOpen,
      videoOpen,
      menuOpen,
      toast,
      subscribed,
      subscribe,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
