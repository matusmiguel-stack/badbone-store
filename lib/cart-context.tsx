"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem, Producto } from "./types";

interface CartContextType {
  items: CartItem[];
  addItem: (producto: Producto, talla: string, cantidad?: number) => void;
  removeItem: (productoId: string, talla: string) => void;
  updateQuantity: (productoId: string, talla: string, cantidad: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("badbone-cart");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("badbone-cart", JSON.stringify(items));
  }, [items]);

  function addItem(producto: Producto, talla: string, cantidad = 1) {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.producto.id === producto.id && i.talla === talla
      );
      if (existing) {
        return prev.map((i) =>
          i.producto.id === producto.id && i.talla === talla
            ? { ...i, cantidad: i.cantidad + cantidad }
            : i
        );
      }
      return [...prev, { producto, talla, cantidad }];
    });
  }

  function removeItem(productoId: string, talla: string) {
    setItems((prev) =>
      prev.filter((i) => !(i.producto.id === productoId && i.talla === talla))
    );
  }

  function updateQuantity(productoId: string, talla: string, cantidad: number) {
    if (cantidad <= 0) {
      removeItem(productoId, talla);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.producto.id === productoId && i.talla === talla
          ? { ...i, cantidad }
          : i
      )
    );
  }

  function clearCart() {
    setItems([]);
  }

  const total = items.reduce(
    (sum, i) => sum + i.producto.precio * i.cantidad,
    0
  );
  const count = items.reduce((sum, i) => sum + i.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, total, count }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
