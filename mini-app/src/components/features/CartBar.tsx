"use client";

import { useCartStore } from "@/store/cartStore";
import { formatMoney } from "@/lib/utils";
import { useTelegram } from "@/hooks/useTelegram";

// Savatda mahsulot bo'lganda pastda paydo bo'ladigan suzuvchi panel
export function CartBar() {
  const count = useCartStore((s) => s.count());
  const total = useCartStore((s) => s.total());
  const isOpen = useCartStore((s) => s.isOpen);
  const open = useCartStore((s) => s.open);
  const { haptic } = useTelegram();

  if (count === 0 || isOpen) return null;

  return (
    <div className="fixed bottom-[68px] left-1/2 z-30 w-full max-w-md -translate-x-1/2 px-4">
      <button
        onClick={() => {
          haptic("medium");
          open();
        }}
        className="flex w-full items-center justify-between rounded-2xl bg-brand px-5 py-4 text-white shadow-soft active:bg-brand-dark"
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white/25 px-1.5 text-xs">
            {count}
          </span>
          Savatni ko&apos;rish
        </span>
        <span className="text-[15px] font-bold">{formatMoney(total)}</span>
      </button>
    </div>
  );
}
