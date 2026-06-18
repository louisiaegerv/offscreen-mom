import { notFound } from "next/navigation";
import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { ProductAddButton } from "@/components/organisms/ProductAddButton";
import { getProductBySlug } from "@/lib/db/queries/products";
import { formatCurrency } from "@/lib/utils/formatCurrency";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description || undefined,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.isActive) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Product image
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <Heading as="h1" className="mb-2">{product.name}</Heading>
          <p className="mb-6 text-2xl font-semibold text-sage">
            {formatCurrency(product.priceCents)}
          </p>
          <div className="mb-8 whitespace-pre-line text-muted-foreground">
            {product.description}
          </div>
          <ProductAddButton product={product} />
        </div>
      </div>
    </div>
  );
}
