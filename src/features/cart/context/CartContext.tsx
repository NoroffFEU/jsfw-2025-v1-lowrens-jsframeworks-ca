"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { CartItem, CartProduct } from "@/features/cart/types/cart";
import {
  calculateCartItemCount,
  calculateCartTotal,
  readCartFromStorage,
  writeCartToStorage,
} from "@/features/cart/utils/cartStorage";

interface CartContextValue {
  items: CartItem[];
  addItem: (product: CartProduct, quantity?: number) => void;
  removeItem: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setItems(readCartFromStorage());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      writeCartToStorage(items);
    }
  }, [isHydrated, items]);

  const addItem = useCallback((product: CartProduct, quantity = 1) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }

      return [
        ...currentItems,
        {
          id: product.id,
          title: product.title,
          imageUrl: product.imageUrl,
          imageAlt: product.imageAlt,
          price: product.price,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }, []);

  const increaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) => (item.id === productId ? { ...item, quantity: item.quantity + 1 } : item)),
    );
  }, []);

  const decreaseQuantity = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return item;
        }

        if (item.quantity === 1) {
          return [];
        }

        return { ...item, quantity: item.quantity - 1 };
      }),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems((currentItems) => {
      if (currentItems.length === 0) {
        return currentItems;
      }

      return [];
    });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      addItem,
      removeItem,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
      totalItems: calculateCartItemCount(items),
      totalPrice: calculateCartTotal(items),
    };
  }, [addItem, clearCart, decreaseQuantity, increaseQuantity, items, removeItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
