"use client";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CheckoutForm } from "./CheckoutForm";
import { useCartStore } from "@/store/cartStore";
import { formatMoney } from "@/lib/utils";
import { useTelegram } from "@/hooks/useTelegram";

// Butun ilova bo'ylab bitta savat oynasi (layout ichida joylashadi)
export function CartSheet() {
  const isOpen = useCartStore((s) => s.isOpen);
  const step = useCartStore((s) => s.step);
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.total());
  const close = useCartStore((s) => s.close);
  const inc = useCartStore((s) => s.inc);
  const dec = useCartStore((s) => s.dec);
  const remove = useCartStore((s) => s.remove);
  const toCheckout = useCartStore((s) => s.toCheckout);
  const toCart = useCartStore((s) => s.toCart);
  const { haptic } = useTelegram();

  const isEmpty = items.length === 0;
  const title = step === "cart" ? "Savatcha" : "Rasmiylashtirish";

  return (
    <Modal
      open={isOpen}
      onClose={close}
      title={title}
    >
      {step === "checkout" ? (
        <>
          {/* Orqaga qaytish */}
          <button
            onClick={toCart}
            className="px-5 pb-1 text-sm font-medium text-gray-400 active:text-gray-600"
          >
            ← Savatga qaytish
          </button>
          <CheckoutForm />
        </>
      ) : isEmpty ? (
        <div className="px-6 py-12 text-center">
          <div className="text-4xl">🛒</div>
          <p className="mt-3 text-sm text-gray-400">Savatingiz bo&apos;sh</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 px-5 py-2">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center gap-3 rounded-2xl border border-gray-100 p-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {item.name}
                  </p>
                  <p className="text-[13px] text-gray-400">
                    {formatMoney(item.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 rounded-full bg-gray-50 px-2 py-1">
                  <button
                    onClick={() => {
                      haptic("light");
                      dec(item.productId);
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm"
                  >
                    −
                  </button>
                  <span className="min-w-4 text-center text-sm font-bold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => {
                      haptic("light");
                      inc(item.productId);
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pastki yig'indi va tugma */}
          <div className="sticky bottom-0 border-t border-gray-100 bg-white px-5 pb-6 pt-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-gray-400">Jami</span>
              <span className="text-lg font-bold text-gray-900">
                {formatMoney(total)}
              </span>
            </div>
            <Button
              fullWidth
              onClick={() => {
                haptic("medium");
                toCheckout();
              }}
            >
              Buyurtmani tasdiqlash
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}
