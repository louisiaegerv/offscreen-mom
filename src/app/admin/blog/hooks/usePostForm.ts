"use client";

import { useCallback, useState } from "react";
import type { Post } from "@/types";

export type PostForm = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  mdxContent: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  status: string;
};

const emptyForm: PostForm = {
  id: 0,
  slug: "",
  title: "",
  excerpt: "",
  mdxContent: "",
  featuredImage: "",
  metaTitle: "",
  metaDescription: "",
  status: "draft",
};

function postToForm(post: Post): PostForm {
  return {
    ...post,
    excerpt: post.excerpt ?? "",
    featuredImage: post.featuredImage ?? "",
    metaTitle: post.metaTitle ?? "",
    metaDescription: post.metaDescription ?? "",
  };
}

export function usePostForm(onSaved: () => Promise<void>) {
  const [form, setForm] = useState<PostForm>(emptyForm);

  const reset = useCallback(() => setForm(emptyForm), []);

  const startCreate = useCallback(() => {
    setForm(emptyForm);
  }, []);

  const startEdit = useCallback((post: Post) => {
    setForm(postToForm(post));
  }, []);

  const updateField = useCallback(<K extends keyof PostForm>(field: K, value: PostForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const save = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const method = form.id ? "PUT" : "POST";
      await fetch("/api/admin/posts", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      reset();
      await onSaved();
    },
    [form, onSaved, reset]
  );

  return { form, reset, startCreate, startEdit, updateField, save };
}
