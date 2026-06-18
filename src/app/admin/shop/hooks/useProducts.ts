"use client";

import { useCallback, useEffect, useState } from "react";
import type { Product } from "@/types";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/products");
    setProducts((await res.json()) as Product[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = useCallback(async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    await fetch(`/api/admin/products?id=${id}`, { method: "DELETE" });
    await load();
  }, [load]);

  return { products, load, remove };
}
