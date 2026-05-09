"use client";

import { useState } from "react";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { product, variants, loading } = useProduct(id);
  const { addToCart } = useCart();

  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 w-24 bg-white/5 rounded mb-8" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-[3/4] bg-white/5 rounded-2xl" />
          <div className="space-y-6">
            <div className="h-12 bg-white/5 rounded w-3/4" />
            <div className="h-6 bg-white/5 rounded w-1/4" />
            <div className="h-24 bg-white/5 rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-space font-bold mb-4">Product not found</h2>
        <button onClick={() => router.back()} className="text-primary hover:underline">
          Go back
        </button>
      </div>
    );
  }

  const selectedVariant = variants?.find(v => v.id === selectedVariantId) || variants?.[0];
  const currentPrice = product.price + (selectedVariant?.priceDelta || 0);

  const handleAddToCart = () => {
    if (!selectedVariant) return;
    addToCart(product, selectedVariant, quantity);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 bg-card">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-space font-bold mb-2">{product.name}</h1>
          <p className="text-2xl text-primary font-bold mb-6">₹{currentPrice}</p>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {variants?.length > 0 && (
            <div className="mb-8 space-y-6">
              <div>
                <h3 className="text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">Select Variant</h3>
                <div className="flex flex-wrap gap-3">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setSelectedVariantId(v.id);
                        setQuantity(1);
                      }}
                      className={cn(
                        "px-4 py-2 rounded-lg border text-sm font-medium transition-all",
                        (selectedVariantId === v.id || (!selectedVariantId && v.id === variants[0].id))
                          ? "bg-white text-black border-white"
                          : "bg-card border-white/10 hover:border-white/30 text-zinc-300"
                      )}
                    >
                      {v.color} - {v.size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="mt-auto pt-8 border-t border-white/5">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm text-zinc-400">Quantity</span>
              <div className="flex items-center bg-card border border-white/10 rounded-lg overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-white/5 transition-colors text-zinc-300"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(selectedVariant?.stock || 1, quantity + 1))}
                  className="p-2 hover:bg-white/5 transition-colors text-zinc-300"
                  disabled={quantity >= (selectedVariant?.stock || 0)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {selectedVariant && (
                <span className="text-sm text-zinc-500">
                  {selectedVariant.stock > 0 ? `${selectedVariant.stock} left in stock` : <span className="text-destructive">Out of stock</span>}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant || selectedVariant.stock === 0}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-5 h-5" />
              {selectedVariant?.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
