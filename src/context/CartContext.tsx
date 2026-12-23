"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, OrderType } from "@/types/ordering";

const STORAGE_KEY = "arminar_cart_v1";
const ORDER_TYPE_KEY = "arminar_order_type_v1";

interface CartContextValue {
  items: CartItem[];
  orderType: OrderType;
  isDrawerOpen: boolean;
  totalItems: number;
  subtotal: number;
  setOrderType: (type: OrderType) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "cartId">) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function makeCartId(menuItemId: string, notes: string): string {
  return `${menuItemId}::${notes.trim().toLowerCase()}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orderType, setOrderTypeState] = useState<OrderType>("takeaway");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const rawCart = localStorage.getItem(STORAGE_KEY);
        if (rawCart) {
          const parsed = JSON.parse(rawCart);
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
        const rawType = localStorage.getItem(ORDER_TYPE_KEY);
        if (rawType === "takeaway" || rawType === "delivery") {
          setOrderTypeState(rawType);
        }
      } catch {
        // ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const setOrderType = useCallback((type: OrderType) => {
    setOrderTypeState(type);
    try {
      localStorage.setItem(ORDER_TYPE_KEY, type);
    } catch {
      // ignore
    }
  }, []);

  const addItem = useCallback((incoming: Omit<CartItem, "cartId">) => {
    const normalizedNotes = incoming.notes.trim();
    const cartId = makeCartId(incoming.menuItemId, normalizedNotes);
    setItems((prev) => {
      const existing = prev.find((i) => i.cartId === cartId);
      if (existing) {
        return prev.map((i) =>
          i.cartId === cartId
            ? { ...i, quantity: Math.min(20, i.quantity + incoming.quantity) }
            : i
        );
      }
      return [
        ...prev,
        {
          ...incoming,
          notes: normalizedNotes,
          cartId,
          quantity: Math.max(1, Math.min(20, incoming.quantity)),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((cartId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: Math.min(20, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((cartId: string) => {
    setItems((prev) => prev.filter((item) => item.cartId !== cartId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      orderType,
      isDrawerOpen,
      totalItems,
      subtotal,
      setOrderType,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      orderType,
      isDrawerOpen,
      totalItems,
      subtotal,
      setOrderType,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
