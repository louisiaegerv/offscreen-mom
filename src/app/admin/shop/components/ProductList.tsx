"use client";

import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Product } from "@/types";

type ProductListProps = {
  products: Product[];
  onCreate: () => void;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
};

export function ProductList({ products, onCreate, onEdit, onDelete }: ProductListProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1">Products</Heading>
        <Button onClick={onCreate}>
          <Plus className="h-4 w-4" />
          New product
        </Button>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border bg-cream p-12 text-center">
          <p className="font-serif text-lg font-semibold">No products yet</p>
          <p className="text-sm text-muted-foreground">Create your first product to get started.</p>
          <Button className="mt-4" onClick={onCreate}>
            <Plus className="h-4 w-4" />
            New product
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/5] bg-cream">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="truncate font-serif text-lg font-semibold">{product.name}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
                      product.isActive
                        ? "bg-sage/10 text-sage"
                        : "bg-warm-orange/10 text-warm-orange"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="text-sm font-medium text-sage">{formatCurrency(product.priceCents)}</p>
                <p className="mb-4 text-sm text-muted-foreground">/{product.slug}</p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => onEdit(product)}
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-warm-orange hover:bg-warm-orange/10"
                    onClick={() => onDelete(product.id)}
                    aria-label="Delete product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
