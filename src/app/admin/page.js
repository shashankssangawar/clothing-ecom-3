"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { useOrders } from "@/hooks/useOrders";
import { Package, ShoppingBag, Tag, Ticket } from "lucide-react";

export default function AdminPage() {
  const [data, setData] = useState({ products: [], variants: [], coupons: [] });
  const { orders, loading: ordersLoading, updateStatus } = useOrders();
  const [loading, setLoading] = useState(true);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateStatus(orderId, newStatus);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const idb = await import("@/lib/db/schema").then(m => m.initDB());
        const [products, variants, coupons] = await Promise.all([
          idb.getAll("products"),
          idb.getAll("variants"),
          idb.getAll("coupons"),
        ]);
        setData({ products, variants, coupons });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading || ordersLoading) {
    return <div className="container mx-auto px-4 py-20 text-center animate-pulse">Loading Admin Panel...</div>;
  }

  const statCards = [
    { label: "Total Orders", value: orders.length, icon: Package, color: "text-blue-400", bg: "bg-blue-400/10" },
    { label: "Total Products", value: data.products.length, icon: ShoppingBag, color: "text-purple-400", bg: "bg-purple-400/10" },
    { label: "Active Coupons", value: data.coupons.filter(c => c.isActive).length, icon: Ticket, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    { label: "Low Stock Variants", value: data.variants.filter(v => v.stock < 5).length, icon: Tag, color: "text-red-400", bg: "bg-red-400/10" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-space font-bold mb-2">Admin Dashboard</h1>
        <p className="text-zinc-400">Manage your store, inventory, and orders.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-card border border-white/5 rounded-2xl p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <p className="text-2xl font-bold font-space">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-xl font-space font-bold mb-6">Recent Orders</h2>
          <div className="space-y-4">
            {orders.length === 0 ? (
              <p className="text-zinc-500 text-sm">No orders yet.</p>
            ) : (
              orders.slice().reverse().map(order => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-background border border-white/5 rounded-xl">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-xs text-zinc-500">{new Date(order.date).toLocaleString()}</p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <p className="font-bold text-primary">₹{order.total}</p>
                    <select 
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className="text-[10px] font-bold px-2 py-1 bg-white/10 rounded uppercase text-zinc-300 border-none outline-none appearance-none cursor-pointer hover:bg-white/20 transition-colors"
                    >
                      <option value="PLACED" className="text-black">PLACED</option>
                      <option value="DISPATCHED" className="text-black">DISPATCHED</option>
                      <option value="IN_TRANSIT" className="text-black">IN_TRANSIT</option>
                      <option value="DELIVERED" className="text-black">DELIVERED</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Inventory Overview */}
        <div className="bg-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-xl font-space font-bold mb-6">Inventory Status</h2>
          <div className="space-y-4">
            {data.variants.map(variant => {
              const product = data.products.find(p => p.id === variant.productId);
              return (
                <div key={variant.id} className="flex items-center justify-between p-4 bg-background border border-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <img src={product?.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-white/5" />
                    <div>
                      <p className="font-medium text-sm truncate max-w-[200px]">{product?.name}</p>
                      <p className="text-xs text-zinc-500">{variant.color} / {variant.size}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${variant.stock < 5 ? "text-destructive" : "text-emerald-400"}`}>
                      {variant.stock} left
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
