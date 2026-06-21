import { Router } from "express";
import { prisma } from "../db";

const router = Router();

// GET /api/products — barcha pizzalar ro'yxati
router.get("/", async (_req, res) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { id: "asc" } });
    res.json(products);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Mahsulotlarni olishda xatolik" });
  }
});

export default router;
