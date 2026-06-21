import { create } from "zustand";
import type { CartItem, Product } from "@/types";

type Step = "cart" | "checkout";

interface CartState {
  items: CartItem[];
  isOpen: boolean; // savat oynasi ochiqmi
  step: Step; // savat ichidagi bosqich

  add: (product: Product) => void;
  inc: (productId: number) => void;
  dec: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;

  open: () => void;
  close: () => void;
  toCheckout: () => void;
  toCart: () => void;

  // Eski buyurtmani qaytadan savatga solib, tasdiqlash bosqichiga o'tkazadi
  reorder: (items: CartItem[]) => void;

  count: () => number;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  step: "cart",

  add: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.productId === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ],
      };
    }),

  inc: (productId) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
      ),
    })),

  dec: (productId) =>
    set((state) => ({
      items: state.items
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0),
    })),

  remove: (productId) =>
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    })),

  clear: () => set({ items: [] }),

  open: () => set({ isOpen: true, step: "cart" }),
  close: () => set({ isOpen: false }),
  toCheckout: () => set({ step: "checkout" }),
  toCart: () => set({ step: "cart" }),

  reorder: (items) =>
    set({
      items: items.map((i) => ({ ...i })),
      isOpen: true,
      step: "checkout",
    }),

  count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
}));
