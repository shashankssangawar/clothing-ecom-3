import { openDB } from "idb";
import seedData from "./seed.json";

const DB_NAME = "nova_ecommerce_db";
const DB_VERSION = 1;

export async function initDB() {
  const db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("products")) {
        const productStore = db.createObjectStore("products", { keyPath: "id" });
        productStore.createIndex("categoryId", "categoryId");
      }
      if (!db.objectStoreNames.contains("categories")) {
        db.createObjectStore("categories", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("variants")) {
        const variantStore = db.createObjectStore("variants", { keyPath: "id" });
        variantStore.createIndex("productId", "productId");
      }
      if (!db.objectStoreNames.contains("coupons")) {
        const couponStore = db.createObjectStore("coupons", { keyPath: "code" });
      }
      if (!db.objectStoreNames.contains("orders")) {
        db.createObjectStore("orders", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("banners")) {
        db.createObjectStore("banners", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("users")) {
        db.createObjectStore("users", { keyPath: "id" });
      }
      // Simple key-value store for singletons like 'cart'
      if (!db.objectStoreNames.contains("state")) {
        db.createObjectStore("state");
      }
    },
  });

  // Seed Data if empty
  const tx = db.transaction("products", "readonly");
  const count = await tx.store.count();
  if (count === 0) {
    await seedDatabase(db);
  }

  return db;
}

async function seedDatabase(db) {
  const stores = ["categories", "products", "variants", "coupons", "banners"];
  
  for (const storeName of stores) {
    const tx = db.transaction(storeName, "readwrite");
    const data = seedData[storeName];
    if (data) {
      for (const item of data) {
        await tx.store.put(item);
      }
    }
    await tx.done;
  }
}
