import { useState, useEffect } from "react";
import { db } from "@/lib/db";

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await db.getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const placeOrder = async (orderData) => {
    try {
      const orderId = await db.createOrder(orderData);
      await loadOrders(); // Refresh orders
      return orderId;
    } catch (error) {
      throw error;
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await db.updateOrderStatus(id, status);
      await loadOrders();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const getOrder = async (id) => {
    try {
      return await db.getOrderById(id);
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  return { orders, loading, placeOrder, refreshOrders: loadOrders, updateStatus, getOrder };
}
