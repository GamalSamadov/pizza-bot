"use client";

import type { Product } from "@/types";
import { formatMoney } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useTelegram } from "@/hooks/useTelegram";

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  const item = useCartStore((s) =>
    s.items.find((i) => i.productId === product.id)
  );
  const inc = useCartStore((s) => s.inc);
  const dec = useCartStore((s) => s.dec);
  const { haptic } = useTelegram();

  const handleAdd = () => {
    haptic("light");
    add(product);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-soft">
      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold text-gray-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-gray-400">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[15px] font-bold text-gray-900">
            {formatMoney(product.price)}
          </span>

          {!item ? (
            <button
              onClick={handleAdd}
              className="flex h-9 items-center gap-1 rounded-full bg-brand px-4 text-sm font-semibold text-white active:bg-brand-dark"
            >
              + Qo&apos;shish
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-full bg-brand-soft px-2 py-1">
              <button
                onClick={() => {
                  haptic("light");
                  dec(product.id);
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand"
              >
                −
              </button>
              <span className="min-w-4 text-center text-sm font-bold text-brand">
                {item.quantity}
              </span>
              <button
                onClick={() => {
                  haptic("light");
                  inc(product.id);
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
