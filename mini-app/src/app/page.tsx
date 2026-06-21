"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types";
import { getProducts } from "@/lib/api";
import { Header } from "@/components/layout/Header";
import { ProductCard } from "@/components/features/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("Pizzalarni yuklab bo'lmadi. Server ishlayaptimi?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <Header title="Pizza menyusi" subtitle="Issiq, mazali va tez yetkaziladi" />

      <div className="px-4 pt-2">
        {loading && (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-3xl bg-gray-100"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="mt-10 text-center text-sm text-gray-400">{error}</div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
