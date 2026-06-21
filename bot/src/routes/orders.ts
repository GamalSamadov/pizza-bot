import { Router } from "express";
import { prisma } from "../db";
import { notifyNewOrder } from "../lib/notify";
import type { OrderItem } from "../lib/format";

const router = Router();

// GET /api/orders?telegramId=123 — mijozning oldingi buyurtmalari
router.get("/", async (req, res) => {
  try {
    const telegramId = String(req.query.telegramId ?? "");
    if (!telegramId) return res.json([]);

    const user = await prisma.user.findUnique({ where: { telegramId } });
    if (!user) return res.json([]);

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json(orders);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Buyurtmalarni olishda xatolik" });
  }
});

// POST /api/orders — yangi buyurtma yaratish
router.post("/", async (req, res) => {
  try {
    const {
      telegramId,
      customerName,
      customerPhone,
      location,
      items,
      total,
    } = req.body as {
      telegramId: string | number;
      customerName: string;
      customerPhone: string;
      location: string;
      items: OrderItem[];
      total: number;
    };

    // Oddiy tekshiruv
    if (
      !telegramId ||
      !customerName ||
      !customerPhone ||
      !location ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({ error: "Ma'lumotlar to'liq emas" });
    }

    const tgId = String(telegramId);

    // Mijozni yaratamiz yoki yangilaymiz
    const user = await prisma.user.upsert({
      where: { telegramId: tgId },
      update: { name: customerName, phone: customerPhone },
      create: { telegramId: tgId, name: customerName, phone: customerPhone },
    });

    // Buyurtmani bazaga yozamiz
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        items: items as object,
        total,
        location,
        customerName,
        customerPhone,
      },
    });

    // Adminga chek + mijozga tasdiqni yuboramiz
    await notifyNewOrder(
      {
        id: order.id,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        location: order.location,
        items: items,
        total: order.total,
        createdAt: order.createdAt,
      },
      tgId
    );

    res.json({ ok: true, orderId: order.id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Buyurtmani saqlashda xatolik" });
  }
});

export default router;
