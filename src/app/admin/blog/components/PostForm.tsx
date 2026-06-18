"use client";

import { Heading } from "@/components/atoms/Heading";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";
import { Select } from "@/components/atoms/Select";
import { ArrowLeft } from "lucide-react";
import type { PostForm } from "../hooks/usePostForm";

type PostFormProps = {
  form: PostForm;
  onChange: <K extends keyof PostForm>(field: K, value: PostForm[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};

export function PostForm({ form, onChange, onSubmit, onCancel }: PostFormProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button type="button" variant="ghost" size="icon" onClick={onCancel} aria-label="Back to posts">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Heading as="h1">{form.id ? "Edit post" : "New post"}</Heading>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 rounded-2xl bg-cream p-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Slug</span>
            <Input
              placeholder="post-slug"
              value={form.slug}
              onChange={(e) => onChange("slug", e.target.value)}
              required
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Title</span>
            <Input
              placeholder="Post title"
              value={form.title}
              onChange={(e) => onChange("title", e.target.value)}
              required
            />
          </label>
        </div>

        <label className="space-y-1.5">
          <span className="text-sm font-medium">MDX Content</span>
          <textarea
            placeholder="Write your post in MDX..."
            value={form.mdxContent}
            onChange={(e) => onChange("mdxContent", e.target.value)}
            required
            rows={8}
            className="w-full rounded-md border border-border bg-white px-4 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Status</span>
            <Select value={form.status} onChange={(e) => onChange("status", e.target.value)}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </Select>
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Featured image URL</span>
            <Input
              placeholder="https://..."
              value={form.featuredImage}
              onChange={(e) => onChange("featuredImage", e.target.value)}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Meta title</span>
            <Input
              placeholder="SEO title"
              value={form.metaTitle}
              onChange={(e) => onChange("metaTitle", e.target.value)}
            />
          </label>
          <label className="space-y-1.5">
            <span className="text-sm font-medium">Meta description</span>
            <Input
              placeholder="SEO description"
              value={form.metaDescription}
              onChange={(e) => onChange("metaDescription", e.target.value)}
            />
          </label>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">{form.id ? "Update post" : "Create post"}</Button>
        </div>
      </form>
    </div>
  );
}
