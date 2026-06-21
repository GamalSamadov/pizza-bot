"use client";

import { useEffect, useState } from "react";

// Telegram WebApp skripti yuklanguncha kichik kutish ekranini ko'rsatadi
export function TelegramProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-3xl animate-pulse">🍕</div>
      </div>
    );
  }

  return <>{children}</>;
}
