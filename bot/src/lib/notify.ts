import { bot } from "../bot";
import { formatOrderReceipt, type OrderItem } from "./format";

interface OrderForNotify {
  id: number;
  customerName: string;
  customerPhone: string;
  location: string;
  items: OrderItem[];
  total: number;
  createdAt: Date;
}

// Yangi buyurtma haqida adminga chek, mijozga tasdiq xabarini yuboradi
export async function notifyNewOrder(
  order: OrderForNotify,
  customerTelegramId: string
) {
  // Bot sozlanmagan bo'lsa (token yo'q) — xabar yubormaymiz
  if (!bot) return;

  const adminId = process.env.ADMIN_ID;
  const receipt = formatOrderReceipt(order);

  // 1) Adminga buyurtma cheki
  if (adminId) {
    try {
      await bot.api.sendMessage(adminId, receipt);
    } catch (e) {
      console.error("Adminga xabar yuborilmadi:", e);
    }
  }

  // 2) Mijozga tasdiqlash xabari
  try {
    await bot.api.sendMessage(
      customerTelegramId,
      "✅ Buyurtmangiz muvaffaqiyatli qabul qilindi va bazamizga saqlandi!\n\nKuryerimiz tez orada siz bilan bog'lanadi. 🍕"
    );
  } catch (e) {
    console.error("Mijozga xabar yuborilmadi:", e);
  }
}
