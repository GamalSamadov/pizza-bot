import { prisma } from "../src/db";
import { seedProducts } from "../src/seed-data";

// `npm run prisma:seed` yoki `prisma db seed` ishga tushganda chaqiriladi
async function main() {
  console.log("🌱 Pizzalar bazaga yozilmoqda...");
  await seedProducts(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
