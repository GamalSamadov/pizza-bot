import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "./db";
import { startBot } from "./bot";
import { seedProducts } from "./seed-data";
import productsRouter from "./routes/products";
import ordersRouter from "./routes/orders";

const app = express();
app.use(cors());
app.use(express.json());

// Tekshiruv uchun
app.get("/health", (_req, res) => res.json({ ok: true }));

// API yo'llari
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

const PORT = Number(process.env.PORT) || 4000;

async function main() {
  // Dastur ishga tushganda baza bo'sh qolmasligi uchun pizzalarni yozamiz
  await seedProducts(prisma);

  app.listen(PORT, () => {
    console.log(`🚀 API ishlamoqda: http://localhost:${PORT}`);
  });

  // Telegram botni ishga tushiramiz
  await startBot();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
