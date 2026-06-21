import type { PrismaClient } from "@prisma/client";

// Boshlang'ich 4 ta pizza. Narxlar so'mda.
export const PIZZAS = [
  {
    name: "Margarita",
    description: "Klassik tomat sousi, mozzarella va rayhon.",
    price: 39000,
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Peperoni",
    description: "Achchiqroq peperoni kolbasa va mozzarella pishlog'i.",
    price: 49000,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Qazi pizza",
    description: "Milliy qazi, piyoz va achchiq qalampir bilan.",
    price: 55000,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80&auto=format&fit=crop",
  },
  {
    name: "Pishloqli",
    description: "To'rt xil pishloq aralashmasi: mozzarella, chedder, parmezan.",
    price: 47000,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&auto=format&fit=crop",
  },
];

// Pizzalarni bazaga yozadi. Idempotent: bir necha marta chaqirilsa ham dublikat yaratmaydi.
export async function seedProducts(prisma: PrismaClient) {
  for (const pizza of PIZZAS) {
    await prisma.product.upsert({
      where: { name: pizza.name },
      update: pizza,
      create: pizza,
    });
  }
  const count = await prisma.product.count();
  console.log(`✅ Bazada ${count} ta pizza mavjud.`);
}
