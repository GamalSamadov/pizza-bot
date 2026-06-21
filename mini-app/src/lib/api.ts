import type { Product, Order, CreateOrderPayload } from "@/types";

// Bo'sh bo'lsa, nisbiy "/api/..." ishlatamiz — next.config.mjs dagi rewrite
// uni backendga (localhost:4000) yo'naltiradi. Tunnel orqali ham shu tarzda ishlaydi.
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Barcha pizzalarni olish
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/api/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Pizzalarni olishda xatolik");
  return res.json();
}

// Mijozning oldingi buyurtmalarini olish
export async function getMyOrders(telegramId: string): Promise<Order[]> {
  const res = await fetch(
    `${BASE_URL}/api/orders?telegramId=${encodeURIComponent(telegramId)}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Buyurtmalarni olishda xatolik");
  return res.json();
}

// Yangi buyurtma yaratish
export async function createOrder(
  payload: CreateOrderPayload
): Promise<{ ok: boolean; orderId: number }> {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Buyurtmani yuborishda xatolik");
  }
  return res.json();
}
