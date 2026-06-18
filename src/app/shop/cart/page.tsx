"use client";

import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalCents, clearCart } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);

  async function checkout() {
    setCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setCheckingOut(false);
      }
    } catch {
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Heading as="h1">Your cart is empty</Heading>
        <p className="mt-4 text-muted-foreground">Add some printables to get started.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-8">Shopping Cart</Heading>
      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center gap-4 rounded-xl border border-border bg-white p-4"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-lg bg-cream">
              {item.imageUrl ? (
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  No image
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-serif font-semibold">{item.name}</h3>
              <p className="text-sm text-sage">{formatCurrency(item.priceCents)}</p>
            </div>
            <Input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value) || 1)}
              className="w-20 text-center"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeItem(item.productId)}
              aria-label={`Remove ${item.name}`}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col items-end gap-4">
        <p className="text-xl font-semibold">Total: {formatCurrency(totalCents)}</p>
        <div className="flex gap-4">
          <Button variant="outline" onClick={clearCart}>Clear cart</Button>
          <Button onClick={checkout} isLoading={checkingOut}>Checkout</Button>
        </div>
      </div>
    </div>
  );
}
