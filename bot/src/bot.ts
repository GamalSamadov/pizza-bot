import { Bot } from "grammy";

const token = process.env.BOT_TOKEN ?? "";
const webAppUrl = process.env.WEBAPP_URL ?? "http://localhost:3000";

// Token bo'lsa bot yaratamiz, bo'lmasa null (bu holda faqat API ishlaydi)
export const bot = token ? new Bot(token) : null;

// /start buyrug'i — Mini App'ni ochuvchi tugmani yuboradi
if (bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply(
      "🍕 Assalomu alaykum!\n\nMazali pizzalarga buyurtma berish uchun pastdagi tugmani bosing 👇",
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: "🍕 Menyuni ochish", web_app: { url: webAppUrl } }],
          ],
        },
      }
    );
  });
}

// Botni ishga tushiradi (faqat token mavjud bo'lsa)
export async function startBot() {
  if (!bot) {
    console.warn(
      "⚠️  BOT_TOKEN topilmadi — bot o'chirilgan, faqat API ishlaydi."
    );
    return;
  }

  // Telegramdagi pastki "Menyu" tugmasini ham Mini App'ga bog'laymiz
  await bot.api
    .setChatMenuButton({
      menu_button: {
        type: "web_app",
        text: "🍕 Menyu",
        web_app: { url: webAppUrl },
      },
    })
    .catch(() => {});

  // Long polling rejimida ishga tushiramiz (await qilmaymiz — u to'xtaguncha ishlaydi)
  bot.start();
  console.log("🤖 Bot ishga tushdi.");
}
