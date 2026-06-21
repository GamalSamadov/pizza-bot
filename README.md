# 🍕 Pizza — Telegram Mini App

Telegram Mini App ichida ishlaydigan pizza yetkazib berish loyihasi.

- **`bot/`** — Node.js backend: Telegram bot + API + PostgreSQL (Prisma)
- **`mini-app/`** — Next.js frontend: Telegram Mini App (React + Tailwind + Zustand)

---

## 1. Talablar

- **Node.js** (18+)

Ma'lumotlar bazasi allaqachon **Neon** (bulutli PostgreSQL) ga ulangan, jadvallar yaratilgan va 4 ta pizza yozib qo'yilgan — lokalda PostgreSQL o'rnatish shart emas.

---

## 2. Bot (Backend) ni sozlash

Paketlar o'rnatilgan, baza ulangan. Sizga faqat bot ma'lumotlarini kiritish qoldi.

`bot/.env` faylini oching va ikkita qatorni to'ldiring:

```
BOT_TOKEN="@BotFather dan olingan token"
ADMIN_ID="@userinfobot dan olingan ID raqamingiz"
```

> `DATABASE_URL` va `DIRECT_URL` (Neon) allaqachon to'ldirilgan — ularga tegmang.

Botni va API'ni ishga tushirish:

```bash
cd bot
npm run dev
```

---

## 3. Mini App (Frontend) ni sozlash

Yangi terminal oching:

```bash
cd mini-app
npm install
npm run dev
```

Mini App `http://localhost:3000` da ochiladi.

---

## 4. Telegram bilan ulash

Mini App Telegram ichida ishlashi uchun u **HTTPS** manzilda bo'lishi kerak. Lokal kompyuterda sinash uchun tunel oching:

```bash
npx localtunnel --port 3000
# yoki: ngrok http 3000
```

Olingan HTTPS manzilni `bot/.env` dagi `WEBAPP_URL` ga yozing va botni qayta ishga tushiring.

So'ng Telegramda botingizga `/start` yuboring va "🍕 Menyuni ochish" tugmasini bosing.

---

## Foydali buyruqlar (bot papkasida)

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Botni va API'ni ishga tushiradi |
| `npm run prisma:seed` | Pizzalarni qayta yozadi (xavfsiz, dublikat yaratmaydi) |
| `npx prisma studio` | Bazani brauzerda ko'rish |

> ⚠️ **Diqqat:** Bu Neon bazasi `si-academy` loyihangiz bilan **birgalikda** ishlatilmoqda
> (`lessons`, `students` jadvallari ham shu yerda). Shuning uchun `prisma migrate reset`
> **buyrug'ini ishlatmang** — u butun bazani, jumladan akademiya jadvallarini ham o'chirib yuboradi.
