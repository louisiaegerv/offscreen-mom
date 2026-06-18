import { Heading } from "@/components/atoms/Heading";
import { PostCard } from "@/components/molecules/PostCard";
import { getPublishedPosts } from "@/lib/db/queries/posts";

export const metadata = {
  title: "Blog",
  description: "Encouragement and tips for intentional, screen-free parenting.",
};

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4">Blog</Heading>
      <p className="mb-12 max-w-xl text-muted-foreground">
        Encouragement and tips for intentional parenting.
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
