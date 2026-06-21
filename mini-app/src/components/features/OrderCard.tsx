"use client";

import type { Order } from "@/types";
import { formatMoney, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cartStore";
import { useTelegram } from "@/hooks/useTelegram";

export function OrderCard({ order }: { order: Order }) {
  const reorder = useCartStore((s) => s.reorder);
  const { haptic } = useTelegram();

  const handleReorder = () => {
    haptic("medium");
    // Eski buyurtmadagi pizzalarni savatga solib, tasdiqlash bosqichiga o'tamiz
    reorder(order.items);
  };

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-gray-900">
          Buyurtma #{order.id}
        </span>
        <span className="text-xs text-gray-400">
          {formatDate(order.createdAt)}
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        {order.items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center justify-between text-sm"
          >
            <span className="text-gray-600">
              {item.name}{" "}
              <span className="text-gray-400">× {item.quantity}</span>
            </span>
            <span className="text-gray-500">
              {formatMoney(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        <span className="text-sm text-gray-400">Jami</span>
        <span className="text-base font-bold text-gray-900">
          {formatMoney(order.total)}
        </span>
      </div>

      <Button
        variant="secondary"
        fullWidth
        className="mt-3"
        onClick={handleReorder}
      >
        🔄 Yana shundan buyurtma qilish
      </Button>
    </div>
  );
}
