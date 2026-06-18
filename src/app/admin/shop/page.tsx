"use client";

import { useState } from "react";
import { ProductForm } from "./components/ProductForm";
import { ProductList } from "./components/ProductList";
import { useProducts } from "./hooks/useProducts";
import { useProductForm } from "./hooks/useProductForm";
import type { Product } from "@/types";

type View = "grid" | "form";

export default function AdminShopPage() {
  const [view, setView] = useState<View>("grid");
  const { products, load, remove } = useProducts();
  const { form, reset, startCreate, startEdit, updateField, save } = useProductForm(async () => {
    await load();
    setView("grid");
  });

  function openCreate() {
    startCreate();
    setView("form");
  }

  function openEdit(product: Product) {
    startEdit(product);
    setView("form");
  }

  function cancel() {
    reset();
    setView("grid");
  }

  if (view === "form") {
    return (
      <ProductForm form={form} onChange={updateField} onSubmit={save} onCancel={cancel} />
    );
  }

  return (
    <ProductList
      products={products}
      onCreate={openCreate}
      onEdit={openEdit}
      onDelete={remove}
    />
  );
}
