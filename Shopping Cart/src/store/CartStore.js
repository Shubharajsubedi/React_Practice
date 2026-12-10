import { create } from "zustand";
import {persist} from "zustand/middleware"
export const useCartStore = create(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((p) => p.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((p) =>
                p.id === product.id
                  ? { ...p, quantity: Math.min(p.quantity + 1, p.stock) }
                  : p
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        }),

      setQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((p) =>
            p.id === id ? { ...p, quantity: Math.max(1, Math.min(quantity, p.stock)) } : p
          ),
        })),

      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((p) => p.id !== id) })),

      clearCart: () => set({ cart: [] }),
    }),
    { name: "cart-storage" }
  )
);