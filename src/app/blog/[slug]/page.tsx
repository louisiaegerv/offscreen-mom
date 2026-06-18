import { notFound } from "next/navigation";
import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { MdxRenderer } from "@/lib/mdx/render";
import { parseShortcodes } from "@/lib/mdx/shortcodes";
import { getPostBySlug } from "@/lib/db/queries/posts";
import { AffiliateDisclosure } from "@/components/molecules/AffiliateDisclosure";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || undefined,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || post.status !== "published") notFound();

  const content = parseShortcodes(post.mdxContent);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <Heading as="h1" className="mb-4">{post.title}</Heading>
        {post.publishedAt && (
          <p className="text-sm text-muted-foreground">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        )}
      </header>
      {post.featuredImage && (
        <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      <MdxRenderer source={content} />
      <div className="mt-12">
        <AffiliateDisclosure />
      </div>
    </article>
  );
}
