import Link from "next/link";
import { Heading } from "@/components/atoms/Heading";
import { ProductCard } from "@/components/molecules/ProductCard";
import { Product } from "@/types";
import { ArrowRight } from "lucide-react";

export function ShopShowcase({ products }: { products: Product[] }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-warm-orange">Shop</p>
        <Heading as="h2" className="mb-2">Print. Play. Repeat.</Heading>
        <p className="mb-8 max-w-xl text-muted-foreground">
          Fun and practical printables for every stage.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-shadow-grey hover:text-sage"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
