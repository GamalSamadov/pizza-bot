"use client";

import { useCartStore } from "@/store/cartStore";

// Savat logikasini qulay ko'rinishda beruvchi hook
export function useCart() {
  const items = useCartStore((s) => s.items);
  const count = useCartStore((s) => s.count());
  const total = useCartStore((s) => s.total());

  return {
    items,
    count,
    total,
    isEmpty: items.length === 0,

    add: useCartStore((s) => s.add),
    inc: useCartStore((s) => s.inc),
    dec: useCartStore((s) => s.dec),
    remove: useCartStore((s) => s.remove),
    clear: useCartStore((s) => s.clear),
  };
}
