"use client";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-white/90 px-5 pb-3 pt-5 backdrop-blur-md">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">
        {title}
      </h1>
      {subtitle && <p className="mt-0.5 text-sm text-gray-400">{subtitle}</p>}
    </header>
  );
}
