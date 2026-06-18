"use client";

import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Post } from "@/types";

type PostListProps = {
  posts: Post[];
  onCreate: () => void;
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
};

export function PostList({ posts, onCreate, onEdit, onDelete }: PostListProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1">Blog Posts</Heading>
        <Button onClick={onCreate}>
          <Plus className="h-4 w-4" />
          New post
        </Button>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border bg-cream p-12 text-center">
          <p className="font-serif text-lg font-semibold">No posts yet</p>
          <p className="text-sm text-muted-foreground">Create your first post to get started.</p>
          <Button className="mt-4" onClick={onCreate}>
            <Plus className="h-4 w-4" />
            New post
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] bg-cream">
                {post.featuredImage ? (
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    No image
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="truncate font-serif text-lg font-semibold">{post.title}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${
                      post.status === "published"
                        ? "bg-sage/10 text-sage"
                        : "bg-warm-orange/10 text-warm-orange"
                    }`}
                  >
                    {post.status === "published" ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mb-1 text-sm text-muted-foreground">/{post.slug}</p>
                {post.publishedAt && (
                  <p className="mb-4 text-sm text-sage">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                )}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit(post)}>
                    <Pencil className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-warm-orange hover:bg-warm-orange/10"
                    onClick={() => onDelete(post.id)}
                    aria-label="Delete post"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
