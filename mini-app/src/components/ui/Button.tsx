"use client";

import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white active:bg-brand-dark disabled:opacity-40 shadow-soft",
  secondary: "bg-brand-soft text-brand active:bg-[#ffe4dc]",
  ghost: "bg-gray-50 text-gray-700 active:bg-gray-100",
};

export function Button({
  variant = "primary",
  fullWidth,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed ${
        fullWidth ? "w-full" : ""
      } ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
