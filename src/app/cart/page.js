"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useCoupon } from "@/hooks/useCoupon";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2, Tag } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { cart, loading, updateQuantity, removeFromCart, getSubtotal } = useCart();
  const { appliedCoupon, applyCoupon, removeCoupon, calculateDiscount } = useCoupon();
  const [couponCode, setCouponCode] = useState("");

  if (loading) {
    return <div className="container mx-auto px-4 py-20 text-center animate-pulse">Loading cart...</div>;
  }

  const items = cart?.items || [];
  const subtotal = getSubtotal();
  const discount = calculateDiscount(subtotal, appliedCoupon);
  const total = subtotal - discount;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    await applyCoupon(couponCode, subtotal);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center flex flex-col items-center">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <Tag className="w-10 h-10 text-zinc-500" />
        </div>
        <h2 className="text-3xl font-space font-bold mb-4">Your cart is empty</h2>
        <p className="text-zinc-400 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover our latest collections.</p>
        <Link href="/products" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-space font-bold mb-8">Shopping Cart</h1>
      
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div key={item.variantId} className="flex gap-6 p-4 bg-card border border-white/5 rounded-2xl relative group">
              <Link href={`/products/${item.productId}`} className="w-24 h-32 shrink-0 bg-white/5 rounded-xl overflow-hidden block">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </Link>
              
              <div className="flex flex-col flex-1 py-1">
                <div className="flex justify-between items-start mb-2">
                  <Link href={`/products/${item.productId}`}>
                    <h3 className="font-space font-bold text-lg hover:text-primary transition-colors">{item.name}</h3>
                  </Link>
                  <button 
                    onClick={() => removeFromCart(item.variantId)}
                    className="text-zinc-500 hover:text-destructive transition-colors p-2 -mr-2 -mt-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="text-sm text-zinc-400 mb-4">{item.color} / {item.size}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center bg-background border border-white/10 rounded-lg overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                      className="p-1.5 hover:bg-white/5 text-zinc-400"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                      className="p-1.5 hover:bg-white/5 text-zinc-400"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="font-bold text-lg">₹{item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-white/5 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-space font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-accent">
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4" /> 
                    {appliedCoupon.code}
                    <button onClick={removeCoupon} className="text-zinc-500 hover:text-white ml-2 text-xs underline">Remove</button>
                  </span>
                  <span className="font-medium">-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-white/5 pt-4">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-lg text-primary">₹{total}</span>
              </div>
            </div>

            {/* Coupon Input */}
            {!appliedCoupon && (
              <form onSubmit={handleApplyCoupon} className="mb-6 flex gap-2">
                <input 
                  type="text" 
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Promo Code" 
                  className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/50"
                />
                <button type="submit" className="bg-white/10 text-white px-4 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">
                  Apply
                </button>
              </form>
            )}

            <button 
              onClick={() => router.push('/checkout')}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
