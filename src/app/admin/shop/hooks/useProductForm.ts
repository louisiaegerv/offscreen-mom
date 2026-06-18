"use client";

import { useCallback, useState } from "react";
import type { Product } from "@/types";

export type ProductForm = {
  id: number;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  downloadUrl: string;
  affiliateUrl: string;
  type: "digital" | "physical";
  isActive: boolean;
};

const emptyForm: ProductForm = {
  id: 0,
  slug: "",
  name: "",
  description: "",
  priceCents: 0,
  imageUrl: "",
  downloadUrl: "",
  affiliateUrl: "",
  type: "digital",
  isActive: true,
};

function productToForm(product: Product): ProductForm {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description ?? "",
    priceCents: product.priceCents,
    imageUrl: product.imageUrl ?? "",
    downloadUrl: product.downloadUrl ?? "",
    affiliateUrl: product.affiliateUrl ?? "",
    type: product.type as "digital" | "physical",
    isActive: product.isActive,
  };
}

export function useProductForm(onSaved: () => Promise<void>) {
  const [form, setForm] = useState<ProductForm>(emptyForm);

  const reset = useCallback(() => setForm(emptyForm), []);

  const startCreate = useCallback(() => {
    setForm(emptyForm);
  }, []);

  const startEdit = useCallback((product: Product) => {
    setForm(productToForm(product));
  }, []);

  const updateField = useCallback(
    <K extends keyof ProductForm>(field: K, value: ProductForm[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const save = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const method = form.id ? "PUT" : "POST";
      await fetch("/api/admin/products", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      reset();
      await onSaved();
    },
    [form, onSaved, reset]
  );

  return { form, reset, startCreate, startEdit, updateField, save };
}
