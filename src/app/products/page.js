"use client";

import { useSearchParams } from "next/navigation";
import { useProducts } from "@/hooks/useProducts";
import ProductGrid from "@/components/ProductGrid";
import { Suspense } from "react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const { products, loading } = useProducts(category);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-space font-bold mb-2">
          {category ? `${category.charAt(0).toUpperCase() + category.slice(1)}'s Collection` : "All Products"}
        </h1>
        <p className="text-zinc-400">Discover our carefully curated selection.</p>
      </div>

      {/* Simple Filters (UI only for demo, real filtering would be complex in IDB) */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {["All", "Men", "Women", "Casual", "Formal"].map((c) => (
          <a
            key={c}
            href={c === "All" ? "/products" : `/products?category=${c.toLowerCase()}`}
            className={`px-4 py-2 rounded-full border whitespace-nowrap transition-colors ${
              (category === c.toLowerCase() || (!category && c === "All"))
                ? "bg-primary text-black border-primary"
                : "bg-card border-white/10 hover:bg-white/5 text-zinc-300"
            }`}
          >
            {c}
          </a>
        ))}
      </div>

      <ProductGrid products={products} loading={loading} />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
