import { Heading } from "@/components/atoms/Heading";
import { ProductCard } from "@/components/molecules/ProductCard";
import { AffiliateDisclosure } from "@/components/molecules/AffiliateDisclosure";
import { getActiveProducts } from "@/lib/db/queries/products";

export const metadata = {
  title: "Shop",
  description: "Fun and practical printables for every stage.",
};

export default async function ShopPage() {
  const products = await getActiveProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4">Shop</Heading>
      <p className="mb-12 max-w-xl text-muted-foreground">
        Fun and practical printables for every stage.
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-12">
        <AffiliateDisclosure />
      </div>
    </div>
  );
}
