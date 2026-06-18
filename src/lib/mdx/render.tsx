"use client";

import { MDXRemote } from "next-mdx-remote/rsc";
import { Prose } from "@/components/atoms/Prose";
import Image from "next/image";
import { AffiliateDisclosure } from "@/components/molecules/AffiliateDisclosure";
import Link from "next/link";

function Callout({
  children,
  type = "tip",
}: {
  children: React.ReactNode;
  type?: "tip" | "note" | "warning";
}) {
  const styles = {
    tip: "bg-sage/10 border-sage",
    note: "bg-warm-orange/10 border-warm-orange",
    warning: "bg-red-50 border-red-200",
  };
  return (
    <div className={`my-6 rounded-lg border-l-4 p-4 ${styles[type]}`}>
      <div className="font-serif font-semibold">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
      <div className="mt-1">{children}</div>
    </div>
  );
}

function ProductCardShortcode({ id }: { id: string }) {
  return (
    <div className="my-6 rounded-xl bg-cream p-4">
      <p className="text-sm text-muted-foreground">Product #{id} — view details on the shop page.</p>
      <Link href={`/shop`} className="text-sage hover:underline">
        Browse products
      </Link>
    </div>
  );
}

function AffiliateLink({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  return (
    <Link href={url} target="_blank" rel="noopener noreferrer" className="text-sage hover:underline">
      {title}
    </Link>
  );
}

function Gallery({ images }: { images: string }) {
  const urls = images.split(",").map((s) => s.trim());
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-2">
      {urls.map((src, i) => (
        <div key={i} className="relative aspect-video overflow-hidden rounded-xl bg-cream">
          <Image src={src} alt="" fill className="object-cover" />
        </div>
      ))}
    </div>
  );
}

const components = {
  Callout,
  ProductCard: ProductCardShortcode,
  AffiliateLink,
  Gallery,
  AffiliateDisclosure,
};

export function MdxRenderer({ source }: { source: string }) {
  return (
    <Prose>
      <MDXRemote source={source} components={components} />
    </Prose>
  );
}
