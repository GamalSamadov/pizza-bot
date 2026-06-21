"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Bosh sahifa", icon: "🍕" },
  { href: "/orders", label: "Buyurtmalarim", icon: "📜" },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-gray-100 bg-white shadow-bar">
      <div className="flex">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-1 flex-col items-center gap-0.5 py-2.5"
            >
              <span
                className={`text-xl transition-transform ${
                  active ? "scale-110" : "opacity-40 grayscale"
                }`}
              >
                {tab.icon}
              </span>
              <span
                className={`text-[11px] font-medium ${
                  active ? "text-brand" : "text-gray-400"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
