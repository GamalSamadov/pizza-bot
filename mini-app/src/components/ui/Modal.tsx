"use client";

import { useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

// Pastdan ko'tariladigan (bottom sheet) oyna
export function Modal({ open, onClose, title, children }: ModalProps) {
  // Oyna ochiq paytda orqa fon scroll bo'lmasin
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Orqa fon */}
      <div
        className="absolute inset-0 bg-black/30 animate-fade-in"
        onClick={onClose}
      />

      {/* Oynaning o'zi */}
      <div className="relative flex max-h-[88vh] w-full max-w-md flex-col rounded-t-3xl bg-white animate-slide-up">
        {/* Ushlagich chiziq */}
        <div className="flex justify-center pt-3">
          <div className="h-1.5 w-10 rounded-full bg-gray-200" />
        </div>

        {title && (
          <div className="flex items-center justify-between px-5 pb-2 pt-3">
            <h2 className="text-lg font-bold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 active:bg-gray-100"
              aria-label="Yopish"
            >
              ✕
            </button>
          </div>
        )}

        <div className="no-scrollbar flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
