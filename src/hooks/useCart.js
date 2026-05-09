import { useState, useEffect } from "react";
import { db } from "@/lib/db";
import { toast } from "sonner";

export function useCart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    setLoading(true);
    const data = await db.getCart();
    setCart(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const addToCart = async (product, variant, quantity = 1) => {
    const currentCart = await db.getCart();
    const existingIndex = currentCart.items.findIndex(
      (item) => item.variantId === variant.id
    );

    if (existingIndex > -1) {
      if (currentCart.items[existingIndex].quantity + quantity > variant.stock) {
        toast.error(`Only ${variant.stock} left in stock!`);
        return;
      }
      currentCart.items[existingIndex].quantity += quantity;
    } else {
      currentCart.items.push({
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        price: product.price + variant.priceDelta,
        image: product.image,
        size: variant.size,
        color: variant.color,
        quantity
      });
    }

    await db.saveCart(currentCart);
    setCart(currentCart);
    toast.success("Added to cart");
  };

  const updateQuantity = async (variantId, quantity) => {
    const currentCart = await db.getCart();
    const existingIndex = currentCart.items.findIndex((item) => item.variantId === variantId);
    
    if (existingIndex > -1) {
      if (quantity <= 0) {
        currentCart.items.splice(existingIndex, 1);
      } else {
        currentCart.items[existingIndex].quantity = quantity;
      }
      await db.saveCart(currentCart);
      setCart(currentCart);
    }
  };

  const removeFromCart = async (variantId) => {
    await updateQuantity(variantId, 0);
    toast.info("Removed from cart");
  };

  const clearCart = async () => {
    await db.saveCart({ items: [] });
    setCart({ items: [] });
  };

  const getSubtotal = () => {
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return { cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, getSubtotal };
}
