"use client";

import { Button } from "@/components/atoms/Button";
import { useCart } from "@/hooks/useCart";
import { Product } from "@/types";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";

export function ProductAddButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem({
      productId: product.id,
      name: product.name,
      priceCents: product.priceCents,
      imageUrl: product.imageUrl,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Button onClick={handleClick} size="lg" className="w-full gap-2 md:w-auto">
      {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
      {added ? "Added to cart" : "Add to cart"}
    </Button>
  );
}
