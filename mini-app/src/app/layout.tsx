import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "@/styles/globals.css";
import { TelegramProvider } from "@/providers/TelegramProvider";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { CartBar } from "@/components/features/CartBar";
import { CartSheet } from "@/components/features/CartSheet";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Pizza",
  description: "Mazali pizzalarga buyurtma bering",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={inter.variable}>
      <head>
        {/* Telegram Mini App SDK */}
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className="font-sans">
        <TelegramProvider>
          {/* Markazlashtirilgan telefon kengligidagi konteyner */}
          <div className="mx-auto min-h-screen w-full max-w-md bg-white pb-24">
            {children}
          </div>

          <CartBar />
          <CartSheet />
          <BottomNavigation />
        </TelegramProvider>
      </body>
    </html>
  );
}
