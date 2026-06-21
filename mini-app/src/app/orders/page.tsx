"use client";

import { useEffect, useState } from "react";
import type { Order } from "@/types";
import { getMyOrders } from "@/lib/api";
import { Header } from "@/components/layout/Header";
import { OrderCard } from "@/components/features/OrderCard";
import { useTelegram } from "@/hooks/useTelegram";

export default function OrdersPage() {
  const { telegramId } = useTelegram();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!telegramId) return;
    getMyOrders(telegramId)
      .then(setOrders)
      .catch(() => setError("Buyurtmalarni yuklab bo'lmadi."))
      .finally(() => setLoading(false));
  }, [telegramId]);

  return (
    <main>
      <Header title="Mening buyurtmalarim" subtitle="Oldingi xaridlaringiz" />

      <div className="px-4 pt-2">
        {loading && (
          <div className="space-y-4">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-3xl bg-gray-100"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="mt-10 text-center text-sm text-gray-400">{error}</div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="mt-16 text-center">
            <div className="text-4xl">📜</div>
            <p className="mt-3 text-sm text-gray-400">
              Hozircha buyurtmalaringiz yo&apos;q.
            </p>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
