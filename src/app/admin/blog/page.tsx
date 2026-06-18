"use client";

import { useState } from "react";
import { PostForm } from "./components/PostForm";
import { PostList } from "./components/PostList";
import { usePosts } from "./hooks/usePosts";
import { usePostForm } from "./hooks/usePostForm";
import type { Post } from "@/types";

type View = "grid" | "form";

export default function AdminBlogPage() {
  const [view, setView] = useState<View>("grid");
  const { posts, load, remove } = usePosts();
  const { form, reset, startCreate, startEdit, updateField, save } = usePostForm(async () => {
    await load();
    setView("grid");
  });

  function openCreate() {
    startCreate();
    setView("form");
  }

  function openEdit(post: Post) {
    startEdit(post);
    setView("form");
  }

  function cancel() {
    reset();
    setView("grid");
  }

  if (view === "form") {
    return (
      <PostForm form={form} onChange={updateField} onSubmit={save} onCancel={cancel} />
    );
  }

  return (
    <PostList posts={posts} onCreate={openCreate} onEdit={openEdit} onDelete={remove} />
  );
}
