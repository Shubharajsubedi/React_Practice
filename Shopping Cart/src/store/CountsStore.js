
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCountStore = create(
  persist(
    (set) => ({
      // Store quantities using product IDs
      count: {},

      // Increase product quantity
      increment: (product) => {
        set((state) => {
          const quantity = state.count[product.id] || 1;

          // Do not exceed available stock
          if (quantity >= product.stock) return state;

          return {
            count: {
              ...state.count,
              [product.id]: quantity + 1,
            },
          };
        });
      },

      // Decrease product quantity
      decrement: (id) => {
        set((state) => {
          const quantity = state.count[id] || 1;

          // Minimum quantity is 1
          if (quantity <= 1) return state;

          return {
            count: {
              ...state.count,
              [id]: quantity - 1,
            },
          };
        });
      },

      // Remove quantity when product is deleted
      removeCount: (id) => {
        set((state) => {
          const { [id]: removed, ...rest } = state.count;

          return { count: rest };
        });
      },

      // Reset quantities
      resetCount: () => set({ count: {} }),
    }),
    {
      name: "count-storage",
    }
  )
);

export default useCountStore;
