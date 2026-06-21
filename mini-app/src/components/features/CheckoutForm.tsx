"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { formatMoney } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useTelegram } from "@/hooks/useTelegram";
import { createOrder } from "@/lib/api";

export function CheckoutForm() {
  const { user, telegramId, notify, close } = useTelegram();

  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const clear = useCartStore((s) => s.clear);
  const closeSheet = useCartStore((s) => s.close);

  const [name, setName] = useState(user.first_name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    setError("");
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Iltimos, barcha maydonlarni to'ldiring.");
      return;
    }

    setLoading(true);
    try {
      await createOrder({
        telegramId,
        customerName: name.trim(),
        customerPhone: phone.trim(),
        location: address.trim(),
        items,
        total,
      });

      notify("success");
      clear();
      setDone(true);

      // Bir lahzadan so'ng Mini App'ni yopamiz (Telegram ichida)
      setTimeout(() => {
        closeSheet();
        close();
      }, 1800);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  // Muvaffaqiyatli yuborilgandan keyingi ekran
  if (done) {
    return (
      <div className="flex flex-col items-center px-6 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl">
          ✅
        </div>
        <h3 className="mt-4 text-lg font-bold text-gray-900">
          Buyurtmangiz qabul qilindi!
        </h3>
        <p className="mt-1 text-sm text-gray-400">
          Kuryerimiz tez orada siz bilan bog&apos;lanadi. 🍕
        </p>
      </div>
    );
  }

  return (
    <div className="px-5 pb-6">
      <div className="space-y-3">
        <Input
          label="Ismingiz"
          placeholder="Ism"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Telefon raqamingiz"
          placeholder="+998 90 123 45 67"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <Input
          label="Yetkazib berish manzili"
          placeholder="Shahar, ko'cha, uy"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-brand">{error}</p>
      )}

      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-gray-400">Jami to&apos;lov</span>
        <span className="text-lg font-bold text-gray-900">
          {formatMoney(total)}
        </span>
      </div>

      <Button
        fullWidth
        className="mt-3"
        disabled={loading}
        onClick={handleSubmit}
      >
        {loading ? "Yuborilmoqda..." : "Buyurtmani tasdiqlash"}
      </Button>
    </div>
  );
}
