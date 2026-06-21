"use client";

import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-gray-600">
          {label}
        </span>
      )}
      <input
        className={`w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-[15px] text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-brand focus:bg-white ${className}`}
        {...props}
      />
    </label>
  );
}
