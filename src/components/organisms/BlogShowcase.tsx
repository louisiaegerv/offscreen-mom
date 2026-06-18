import Link from "next/link";
import { Heading } from "@/components/atoms/Heading";
import { PostCard } from "@/components/molecules/PostCard";
import { Post } from "@/types";
import { ArrowRight } from "lucide-react";

export function BlogShowcase({ posts }: { posts: Post[] }) {
  return (
    <section className="bg-porcelain py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-warm-orange">Blog</p>
        <Heading as="h2" className="mb-2">Real talk & helpful ideas</Heading>
        <p className="mb-8 max-w-xl text-muted-foreground">
          Encouragement and tips for intentional parenting.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-shadow-grey hover:text-sage"
          >
            View all posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
