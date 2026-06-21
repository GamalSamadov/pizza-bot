# 🚀 Dokploy'ga deploy qilish — qadamma-qadam qo'llanma

Bu loyiha 2 ta mustaqil ilovadan iborat. Dokploy'ga ham **2 ta Application** qilib joylaymiz:

| Ilova | Papka | Porti | Domen (misol) |
| --- | --- | --- | --- |
| `pizza-api` (bot + API) | `bot/` | 4000 | `api.sizningdomen.uz` |
| `pizza-web` (Mini App) | `mini-app/` | 3000 | `pizza.sizningdomen.uz` |

> **Baza:** Neon (bulutli) allaqachon sozlangan — Dokploy'da baza yaratish **shart emas**.
> Mini App API'ga to'g'ridan-to'g'ri o'zi orqali murojaat qiladi (`BACKEND_URL` orqali).

---

## 0. Sizga nima kerak

1. **Dokploy o'rnatilgan VPS** (server). Agar hali yo'q bo'lsa, serveringizda bir marta:
   ```bash
   curl -sSL https://dokploy.com/install.sh | sh
   ```
   So'ng brauzerda `http://SERVER_IP:3000` ochib, admin akkaunt yarating.
2. **Domen** — kamida 2 ta subdomen ishlatamiz (`api.` va `pizza.`).
3. **GitHub akkaunt** — kodni shu yerga yuklaymiz.

---

## 1. Kodni GitHub'ga yuklash

Loyiha papkasida (terminalda) quyidagilarni bajaring:

```bash
cd /Users/jamalsamadov/Desktop/si-academy/telegram-bot

git init
git add .
git commit -m "Pizza bot + mini app"
```

So'ng [github.com/new](https://github.com/new) da yangi (private) repo yarating, nomini masalan `pizza-bot` qo'ying. Keyin:

```bash
git remote add origin https://github.com/SIZNING_USERNAME/pizza-bot.git
git branch -M main
git push -u origin main
```

> 🔒 **Xavfsiz:** parollar va token `.env` faylida — u `.gitignore`da, ya'ni GitHub'ga **yuklanmaydi**. Maxfiy ma'lumotlarni Dokploy'ga alohida kiritamiz.

---

## 2. DNS sozlash (domenni serverga yo'naltirish)

Domen provayderingizda 2 ta **A record** qo'shing (ikkalasi ham VPS IP manzilingizga):

| Type | Name | Value |
| --- | --- | --- |
| A | `api` | `SERVER_IP` |
| A | `pizza` | `SERVER_IP` |

---

## 3. Dokploy'da loyiha yaratish

1. Dokploy panelga kiring.
2. **Create Project** → nomi: `pizza`.
3. GitHub'ni ulang: **Settings → Git → GitHub** → "Install GitHub App" va repongizga ruxsat bering.

---

## 4. 1-ilova: `pizza-api` (bot + API)

1. `pizza` loyihasi ichida **Create Service → Application**. Nomi: `pizza-api`.
2. **Provider (Source):** GitHub → repongiz → branch `main`.
3. **Build Path (qurish papkasi):** `bot`
4. **Build Type:** `Dockerfile` (Dockerfile yo'li: `Dockerfile`).
5. **Environment** (Variables) bo'limiga quyidagilarni kiriting — qiymatlarni
   lokal `bot/.env` faylingizdan ko'chiring:
   ```
   DATABASE_URL=postgresql://...   (Neon, pooled — bot/.env dan)
   DIRECT_URL=postgresql://...     (Neon, direct — bot/.env dan)
   BOT_TOKEN=...                   (BotFather tokeni)
   ADMIN_ID=...                    (sizning Telegram ID)
   WEBAPP_URL=https://pizza.sizningdomen.uz
   PORT=4000
   ```
   > ⚠️ `WEBAPP_URL` — bu **Mini App** domeni (api emas, pizza!).
6. **Domains:** Add Domain → Host: `api.sizningdomen.uz`, Port: `4000`, **HTTPS/SSL: ON** (Let's Encrypt).
7. (Muhim) **Advanced → Replicas: 1** qoldiring (bot bitta nusxada ishlashi kerak).
8. **Deploy** tugmasini bosing va loglarda `🤖 Bot ishga tushdi` chiqishini kuting.

---

## 5. 2-ilova: `pizza-web` (Mini App)

1. Yana **Create Service → Application**. Nomi: `pizza-web`.
2. **Provider:** o'sha repo, branch `main`.
3. **Build Path:** `mini-app`
4. **Build Type:** `Dockerfile`.
5. **Environment:**
   ```
   BACKEND_URL=https://api.sizningdomen.uz
   PORT=3000
   HOSTNAME=0.0.0.0
   ```
   > `BACKEND_URL` — bu **api** domeni (1-ilovaники).
6. **Domains:** Add Domain → Host: `pizza.sizningdomen.uz`, Port: `3000`, **HTTPS/SSL: ON**.
7. **Deploy** bosing.

---

## 6. Tekshirish

1. Brauzerda `https://pizza.sizningdomen.uz` oching — pizzalar ko'rinishi kerak.
2. Telegram'da botingizga **`/start`** yuboring → **"🍕 Menyu"** tugmasini bosing →
   Mini App **to'g'ridan-to'g'ri Telegram ichida** ochiladi (endi vaqtinchalik tunnel kerak emas!).
3. Buyurtma bering → admin'ga chek, mijozga tasdiq keladi, baza Neon'ga yoziladi.

> Bot ishga tushganda Telegram menyu tugmasini avtomatik `WEBAPP_URL`ga bog'laydi.

---

## 7. (Ixtiyoriy) BotFather'da domenni belgilash

Telegram'da [@BotFather](https://t.me/BotFather) → `/mybots` → botingiz → **Bot Settings →
Menu Button → Configure** → `https://pizza.sizningdomen.uz` kiriting. Bu menyu tugmasini
yanada barqaror qiladi.

---

## Keyin kod o'zgarsa

Lokalda o'zgartirib, GitHub'ga `git push` qilsangiz — Dokploy avtomatik (yoki "Deploy"
tugmasi bilan) yangilaydi. Har ikki ilovani alohida deploy qilasiz.

---

## ❓ Muammolar bo'lsa

| Belgi | Yechim |
| --- | --- |
| Pizzalar yuklanmadi | `pizza-web` da `BACKEND_URL` to'g'rimi? `pizza-api` ishlayaptimi va `api.` domeni ochiladimi (`https://api.../api/products` ni brauzerda sinab ko'ring)? |
| Menyu Telegram'da ochilmadi | `pizza-web` domeni **HTTPS** (SSL) bilan ishlayaptimi? `WEBAPP_URL` to'g'rimi? Botni qayta deploy qiling. |
| Bot xabar yubormayapti | `BOT_TOKEN` va `ADMIN_ID` to'g'rimi? Admin botga avval `/start` bosganmi? |
| Bot 2 marta javob beradi / "conflict" | Faqat **1 ta** bot nusxasi ishlayotganiga ishonch hosil qiling (Replicas = 1) va lokaldagi botni to'xtating. |
| Baza xatosi | `DATABASE_URL` / `DIRECT_URL` Neon'dan to'g'ri ko'chirilganmi? |

> **Baza migratsiyasi:** jadvallar allaqachon Neon'da yaratilgan, shuning uchun deploy
> paytida migratsiya kerak emas. (Yangi/bo'sh baza ishlatsangizgina `bot` papkada
> `npx prisma migrate deploy` ni bir marta ishlatasiz.)

---

## 🧪 Ixtiyoriy: deploy'dan oldin lokalda "production" sinash

Docker o'rnatilgan bo'lsa, butun tizimni lokalda sinashingiz mumkin. Root papkada `.env`
fayl yarating (`bot/.env` dagi qiymatlar bilan), so'ng:

```bash
docker compose up --build
```

`http://localhost:3000` ochiladi. Bu `docker-compose.yml` `web` xizmatini `bot` xizmatiga
ichki tarmoq orqali bog'laydi (bitta domen yondashuvi). To'xtatish: `docker compose down`.
