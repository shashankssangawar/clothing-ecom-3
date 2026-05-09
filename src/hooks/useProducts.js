import { useState, useEffect } from "react";
import { db } from "@/lib/db";

export function useProducts(categoryId = null) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        let data = await db.getProducts();
        if (categoryId) {
          data = data.filter(p => p.categoryId === categoryId);
        }
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [categoryId]);

  return { products, loading };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!id) return;
      setLoading(true);
      try {
        const p = await db.getProductById(id);
        const v = await db.getVariantsByProductId(id);
        setProduct(p);
        setVariants(v);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return { product, variants, loading };
}
