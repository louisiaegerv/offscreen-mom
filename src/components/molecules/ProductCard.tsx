import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Product image
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-serif text-lg font-semibold text-shadow-grey">{product.name}</h3>
        <p className="text-sm font-medium text-sage">{formatCurrency(product.priceCents)}</p>
      </div>
    </Link>
  );
}
