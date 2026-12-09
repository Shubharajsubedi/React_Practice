import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cart: [],

  addToCart: (product) => {
    
    if (get().cart.some((p) => p.id === product.id)) return false;
    set((state) => ({ cart: [...state.cart, product] }));
    return true;
  },

  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((p) => p.id !== id) })),

  clearCart: () => set({ cart: [] }),
}));