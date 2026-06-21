"use client";

import { useEffect, useState } from "react";
import type { TelegramUser, TelegramWebApp } from "@/types";

// Brauzerda (Telegramsiz) sinab ko'rish uchun soxta foydalanuvchi
const DEV_USER: TelegramUser = {
  id: 99999999,
  first_name: "Mehmon",
  username: "dev_user",
};

export function useTelegram() {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setBackgroundColor?.("#ffffff");
      tg.setHeaderColor?.("#ffffff");
      setWebApp(tg);
    }
  }, []);

  const user: TelegramUser = webApp?.initDataUnsafe?.user ?? DEV_USER;

  return {
    webApp,
    user,
    telegramId: String(user.id),
    initData: webApp?.initData ?? "",

    haptic: (style: "light" | "medium" | "heavy" = "light") =>
      webApp?.HapticFeedback?.impactOccurred(style),

    notify: (type: "success" | "error" | "warning" = "success") =>
      webApp?.HapticFeedback?.notificationOccurred(type),

    showAlert: (message: string) =>
      webApp ? webApp.showAlert(message) : window.alert(message),

    close: () => webApp?.close(),
  };
}
