// Pulni chiroyli ko'rsatish: 49000 -> "49 000 so'm"
export function formatMoney(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface ReceiptOrder {
  id: number;
  customerName: string;
  customerPhone: string;
  location: string;
  items: OrderItem[];
  total: number;
  createdAt: Date;
}

// Admin uchun buyurtma cheki matnini tayyorlaydi
export function formatOrderReceipt(order: ReceiptOrder): string {
  const lines = order.items
    .map(
      (i) => `• ${i.name} × ${i.quantity} — ${formatMoney(i.price * i.quantity)}`
    )
    .join("\n");

  const date = new Date(order.createdAt).toLocaleString("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return [
    `🧾 Yangi buyurtma #${order.id}`,
    "",
    `👤 Mijoz: ${order.customerName}`,
    `📞 Telefon: ${order.customerPhone}`,
    `📍 Manzil: ${order.location}`,
    "",
    "🛒 Tarkibi:",
    lines,
    "",
    `💰 Jami: ${formatMoney(order.total)}`,
    `🕒 ${date}`,
  ].join("\n");
}
