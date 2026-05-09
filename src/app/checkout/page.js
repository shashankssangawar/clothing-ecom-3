"use client";

import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { useCoupon } from "@/hooks/useCoupon";
import { useOrders } from "@/hooks/useOrders";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getSubtotal, clearCart } = useCart();
  const { appliedCoupon, calculateDiscount } = useCoupon();
  const { placeOrder } = useOrders();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const subtotal = getSubtotal();
  const discount = calculateDiscount(subtotal, appliedCoupon);
  const total = subtotal - discount;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!cart?.items?.length) return;

    setLoading(true);
    try {
      const newOrder = {
        id: `ORD-${Date.now()}`,
        items: cart.items,
        total,
        subtotal,
        discount,
        couponCode: appliedCoupon?.code || null,
        status: "PLACED",
        date: new Date().toISOString(),
      };

      const id = await placeOrder(newOrder);
      setOrderId(id);
      setSuccess(true);
      await clearCart();
      toast.success("Order placed successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container mx-auto px-4 py-32 text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-accent/20 text-accent rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-space font-bold mb-4">Order Successful!</h1>
        <p className="text-zinc-400 mb-2">Thank you for your purchase.</p>
        <p className="text-zinc-500 mb-8 font-mono">Order ID: {orderId}</p>
        <div className="flex gap-4">
          <Link href="/products" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
            Continue Shopping
          </Link>
          <Link href="/admin" className="bg-card border border-white/10 px-8 py-3 rounded-full font-bold hover:bg-white/5 transition-colors">
            View in Admin
          </Link>
        </div>
      </div>
    );
  }

  if (!cart?.items?.length) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="mb-4">Your cart is empty.</p>
        <Link href="/cart" className="text-primary hover:underline">Go back to Cart</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-space font-bold mb-8">Checkout</h1>
      
      <div className="bg-card border border-white/5 rounded-2xl p-8 mb-8">
        <h2 className="text-xl font-space font-bold mb-6">Fake Payment Details</h2>
        <form onSubmit={handlePlaceOrder}>
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm text-zinc-400 mb-2">Card Number</label>
              <input type="text" value="**** **** **** 4242" disabled className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-zinc-500 cursor-not-allowed" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Expiry</label>
                <input type="text" value="12/26" disabled className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-zinc-500 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-2">CVC</label>
                <input type="text" value="***" disabled className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-zinc-500 cursor-not-allowed" />
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 mb-8">
            <div className="flex justify-between text-lg font-bold mb-2">
              <span>Total to pay</span>
              <span className="text-primary">₹{total}</span>
            </div>
            <p className="text-sm text-zinc-500">Includes simulated checkout logic. Clicking below will deduct inventory.</p>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : `Pay ₹${total}`}
          </button>
        </form>
      </div>
    </div>
  );
}
