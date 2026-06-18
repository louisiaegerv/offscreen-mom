"use client";

import { useCallback, useEffect, useState } from "react";
import type { Post } from "@/types";

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/posts");
    setPosts((await res.json()) as Post[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = useCallback(async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    await fetch(`/api/admin/posts?id=${id}`, { method: "DELETE" });
    await load();
  }, [load]);

  return { posts, load, remove };
}
