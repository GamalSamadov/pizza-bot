# Bot + API (Node.js, Prisma, grammY)
FROM node:20-slim

WORKDIR /app

# Prisma uchun openssl kerak
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Avval paketlar (kesh uchun)
COPY package*.json ./
RUN npm ci

# Qolgan kod
COPY . .

# Prisma clientni generatsiya qilamiz
RUN npx prisma generate

ENV NODE_ENV=production
EXPOSE 4000

# tsx orqali ishga tushiramiz (npm start = tsx src/index.ts)
CMD ["npm", "start"]
