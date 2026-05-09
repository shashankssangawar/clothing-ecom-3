"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex flex-col bg-card rounded-2xl border border-white/5 overflow-hidden animate-pulse">
            <div className="aspect-[3/4] bg-white/5" />
            <div className="p-4 flex flex-col gap-3">
              <div className="h-5 bg-white/5 rounded w-3/4" />
              <div className="h-5 bg-white/5 rounded w-1/4" />
              <div className="h-10 bg-white/5 rounded w-full mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-xl font-space text-zinc-400">No products found</h3>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
