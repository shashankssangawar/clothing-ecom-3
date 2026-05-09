"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductCard({ product }) {
  const isDiscounted = product.originalPrice > product.price;
  const discountPercent = isDiscounted 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group flex flex-col bg-card rounded-2xl border border-white/5 overflow-hidden hover-lift">
      <Link href={`/products/${product.id}`} className="relative aspect-[3/4] overflow-hidden">
        {isDiscounted && (
          <div className="absolute top-3 left-3 z-10 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded">
            -{discountPercent}%
          </div>
        )}
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-space font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-white font-bold">₹{product.price}</span>
          {isDiscounted && (
            <span className="text-zinc-500 text-sm line-through">₹{product.originalPrice}</span>
          )}
        </div>
        <Link 
          href={`/products/${product.id}`}
          className="mt-auto w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground py-2.5 rounded-lg font-medium transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          View Details
        </Link>
      </div>
    </div>
  );
}
