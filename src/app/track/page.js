"use client";

import { useState } from "react";
import { useOrders } from "@/hooks/useOrders";
import { Search, Package, Truck, MapPin, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TrackOrderPage() {
  const { getOrder } = useOrders();
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    setLoading(true);
    setError("");
    setOrder(null);
    
    try {
      const result = await getOrder(orderId.trim());
      if (result) {
        setOrder(result);
      } else {
        setError("Order not found. Please check your Order ID.");
      }
    } catch (err) {
      setError("An error occurred while fetching the order.");
    } finally {
      setLoading(false);
    }
  };

  const statuses = ["PLACED", "DISPATCHED", "IN_TRANSIT", "DELIVERED"];
  
  const getStatusIndex = (status) => statuses.indexOf(status);

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-space font-bold mb-4 text-center">Track Your Order</h1>
      <p className="text-zinc-400 text-center mb-12">Enter your Order ID below to check the current status of your shipment.</p>

      <form onSubmit={handleTrack} className="flex gap-4 mb-16">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. ORD-16839..."
            className="w-full bg-card border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <button 
          type="submit"
          disabled={loading}
          className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {loading ? "Tracking..." : "Track"}
        </button>
      </form>

      {error && (
        <div className="bg-destructive/10 text-destructive border border-destructive/20 rounded-xl p-4 text-center">
          {error}
        </div>
      )}

      {order && (
        <div className="bg-card border border-white/5 rounded-3xl p-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 pb-8 border-b border-white/5 gap-4">
            <div>
              <p className="text-sm text-zinc-400 mb-1">Order Number</p>
              <h2 className="text-xl font-mono font-bold text-white">{order.id}</h2>
            </div>
            <div className="text-left md:text-right">
              <p className="text-sm text-zinc-400 mb-1">Order Date</p>
              <p className="text-white font-medium">{new Date(order.date).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Status Pipeline */}
          <div className="relative flex justify-between items-center mb-16">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 rounded-full z-0"></div>
            
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full z-0 transition-all duration-1000"
              style={{ width: `${(getStatusIndex(order.status) / (statuses.length - 1)) * 100}%` }}
            ></div>

            {[
              { id: "PLACED", label: "Order Placed", icon: Package },
              { id: "DISPATCHED", label: "Dispatched", icon: Truck },
              { id: "IN_TRANSIT", label: "In Transit", icon: MapPin },
              { id: "DELIVERED", label: "Delivered", icon: CheckCircle2 }
            ].map((step, index) => {
              const isActive = getStatusIndex(order.status) >= index;
              const Icon = step.icon;
              return (
                <div key={step.id} className="relative z-10 flex flex-col items-center gap-3">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500",
                    isActive ? "bg-primary text-black shadow-[0_0_15px_rgba(192,132,252,0.5)]" : "bg-zinc-800 text-zinc-500"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={cn(
                    "text-xs md:text-sm font-medium absolute -bottom-8 w-24 text-center",
                    isActive ? "text-primary" : "text-zinc-500"
                  )}>{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Order Details Summary */}
          <div className="bg-background rounded-2xl p-6">
            <h3 className="font-space font-bold mb-4">Items Summary</h3>
            <div className="space-y-4 mb-6">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded bg-white/5 object-cover" />
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-zinc-500">Qty: {item.quantity} • {item.color} / {item.size}</p>
                    </div>
                  </div>
                  <span className="font-bold">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/5 pt-4 flex justify-between items-center text-sm">
              <span className="text-zinc-400">Total Paid</span>
              <span className="text-xl font-bold text-primary">₹{order.total}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
