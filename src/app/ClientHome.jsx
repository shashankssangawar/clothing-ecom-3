"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import BentoGrid from "@/components/BentoGrid";
import ProductGrid from "@/components/ProductGrid";
import { ArrowRight, ShieldCheck, Truck, RefreshCw, CreditCard } from "lucide-react";
import Link from "next/link";

export default function ClientHome() {
  const [data, setData] = useState({ categories: [], banners: [], products: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [categories, banners, products] = await Promise.all([
          db.getCategories(),
          db.getBanners(),
          db.getProducts(),
        ]);
        setData({ categories, banners, products: products.slice(0, 4) });
      } catch (err) {
        console.error("Failed to load DB", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col gap-16">
      <section>
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-space font-bold tracking-tighter mb-4">
            Redefine Your <span className="text-primary">Style</span>.
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl">
            Discover the latest trends in fashion. Premium quality, unparalleled aesthetic.
          </p>
        </div>
        
        {loading ? (
          <div className="h-[800px] w-full bg-card animate-pulse rounded-2xl border border-white/5" />
        ) : (
          <BentoGrid categories={data.categories} banners={data.banners} />
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-space font-bold">Featured Products</h2>
          <Link href="/products" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ProductGrid products={data.products} loading={loading} />
      </section>

      {/* Trust Badges Section */}
      <section className="py-12 border-t border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-card border border-white/5 rounded-full flex items-center justify-center mb-4 text-primary">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="font-space font-bold mb-2">Free Shipping</h3>
            <p className="text-sm text-zinc-400">On all orders over ₹2000</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-card border border-white/5 rounded-full flex items-center justify-center mb-4 text-primary">
              <RefreshCw className="w-8 h-8" />
            </div>
            <h3 className="font-space font-bold mb-2">Easy Returns</h3>
            <p className="text-sm text-zinc-400">30-day return policy</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-card border border-white/5 rounded-full flex items-center justify-center mb-4 text-primary">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-space font-bold mb-2">Secure Checkout</h3>
            <p className="text-sm text-zinc-400">100% protected payments</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-card border border-white/5 rounded-full flex items-center justify-center mb-4 text-primary">
              <CreditCard className="w-8 h-8" />
            </div>
            <h3 className="font-space font-bold mb-2">Flexible Payment</h3>
            <p className="text-sm text-zinc-400">Pay with multiple options</p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-card border border-white/5 rounded-3xl text-center px-4">
        <h2 className="text-3xl font-space font-bold mb-4">Join the NOVA Community</h2>
        <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
          Subscribe to our newsletter and get 10% off your first purchase. Plus, early access to new drops.
        </p>
        <form className="flex max-w-md mx-auto gap-2" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary/50"
          />
          <button className="bg-primary text-primary-foreground font-bold px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
