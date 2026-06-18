"use client";

import { Heading } from "@/components/atoms/Heading";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";
import { Select } from "@/components/atoms/Select";
import { ArrowLeft } from "lucide-react";
import type { ProductForm } from "../hooks/useProductForm";

type ProductFormProps = {
  form: ProductForm;
  onChange: <K extends keyof ProductForm>(field: K, value: ProductForm[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};

export function ProductForm({ form, onChange, onSubmit, onCancel }: ProductFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onCancel}
          aria-label="Back to products"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Heading as="h1">{form.id ? "Edit product" : "New product"}</Heading>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 rounded-2xl bg-cream p-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Slug</span>
            <Input
              placeholder="product-slug"
              value={form.slug}
              onChange={(e) => onChange("slug", e.target.value)}
              required
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Name</span>
            <Input
              placeholder="Product name"
              value={form.name}
              onChange={(e) => onChange("name", e.target.value)}
              required
            />
          </label>
        </div>

        <label className="space-y-1.5">
          <span className="text-sm font-medium">Description</span>
          <textarea
            placeholder="Short description"
            value={form.description}
            onChange={(e) => onChange("description", e.target.value)}
            rows={4}
            className="w-full rounded-md border border-border bg-white px-4 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Price (cents)</span>
            <Input
              type="number"
              placeholder="0"
              value={form.priceCents}
              onChange={(e) => onChange("priceCents", parseInt(e.target.value) || 0)}
              required
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Type</span>
            <Select
              value={form.type}
              onChange={(e) => onChange("type", e.target.value as "digital" | "physical")}
            >
              <option value="digital">Digital</option>
              <option value="physical">Physical</option>
            </Select>
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Status</span>
            <Select
              value={form.isActive ? "true" : "false"}
              onChange={(e) => onChange("isActive", e.target.value === "true")}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </Select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Image URL</span>
            <Input
              placeholder="https://..."
              value={form.imageUrl}
              onChange={(e) => onChange("imageUrl", e.target.value)}
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Download URL</span>
            <Input
              placeholder="https://..."
              value={form.downloadUrl}
              onChange={(e) => onChange("downloadUrl", e.target.value)}
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Affiliate URL</span>
            <Input
              placeholder="https://..."
              value={form.affiliateUrl}
              onChange={(e) => onChange("affiliateUrl", e.target.value)}
            />
          </label>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">{form.id ? "Update product" : "Create product"}</Button>
        </div>
      </form>
    </div>
  );
}
