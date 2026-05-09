import { initDB } from "./schema";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const FAKE_DELAY = 300; // Simulated API delay

export const db = {
  async getProducts() {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.getAll("products");
  },
  async getProductById(id) {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.get("products", id);
  },
  async getVariantsByProductId(productId) {
    const idb = await initDB();
    const variants = await idb.getAllFromIndex("variants", "productId", productId);
    return variants;
  },
  async getCategories() {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.getAll("categories");
  },
  async getCoupons() {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.getAll("coupons");
  },
  async getBanners() {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.getAll("banners");
  },
  // Cart operations
  async getCart() {
    const idb = await initDB();
    const cart = await idb.get("state", "cart");
    return cart || { items: [] };
  },
  async saveCart(cartData) {
    const idb = await initDB();
    await idb.put("state", cartData, "cart");
  },
  // Orders
  async createOrder(orderData) {
    await delay(1000); // slightly longer for order processing
    const idb = await initDB();
    
    // Deduct inventory
    const tx = idb.transaction(["variants", "orders"], "readwrite");
    const variantStore = tx.objectStore("variants");
    const orderStore = tx.objectStore("orders");

    for (const item of orderData.items) {
      const variant = await variantStore.get(item.variantId);
      if (variant && variant.stock >= item.quantity) {
        variant.stock -= item.quantity;
        await variantStore.put(variant);
      } else {
        throw new Error(`Out of stock for ${item.name}`);
      }
    }
    
    await orderStore.put(orderData);
    await tx.done;
    
    // clear cart
    await this.saveCart({ items: [] });
    return orderData.id;
  },
  async getOrders() {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.getAll("orders");
  },
  async getOrderById(id) {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    return idb.get("orders", id);
  },
  async updateOrderStatus(id, status) {
    await delay(FAKE_DELAY);
    const idb = await initDB();
    const order = await idb.get("orders", id);
    if (!order) throw new Error("Order not found");
    order.status = status;
    await idb.put("orders", order);
    return order;
  }
};
