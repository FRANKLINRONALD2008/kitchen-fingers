import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { MenuItem } from '../data/menu';

export interface CartItem extends MenuItem {
  quantity: number;
  specialInstructions?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, instructions?: string) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  updateInstructions: (id: string, instructions: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  recentlyOrdered: MenuItem[];
  addToRecentlyOrdered: (items: MenuItem[]) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kf_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentlyOrdered, setRecentlyOrdered] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem('kf_recent');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('kf_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kf_recent', JSON.stringify(recentlyOrdered));
  }, [recentlyOrdered]);

  const addToCart = useCallback((item: MenuItem, quantity = 1, instructions?: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id
            ? { ...c, quantity: c.quantity + quantity, specialInstructions: instructions || c.specialInstructions }
            : c
        );
      }
      return [...prev, { ...item, quantity, specialInstructions: instructions }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const updateInstructions = useCallback((id: string, instructions: string) => {
    setCart((prev) =>
      prev.map((c) => (c.id === id ? { ...c, specialInstructions: instructions } : c))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const addToRecentlyOrdered = useCallback((items: MenuItem[]) => {
    setRecentlyOrdered((prev) => {
      const newItems = items.filter((item) => !prev.some((p) => p.id === item.id));
      return [...newItems, ...prev].slice(0, 10); // Keep last 10
    });
  }, []);

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateInstructions,
        clearCart,
        cartTotal,
        cartCount,
        recentlyOrdered,
        addToRecentlyOrdered,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
