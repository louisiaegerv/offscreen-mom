"use client";

import { useEffect, useState } from "react";

export function useColoringJob(jobId: number | null) {
  const [status, setStatus] = useState<"pending" | "complete" | "failed">("pending");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!jobId) return;

    let cancelled = false;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/coloring/status/${jobId}`);
        const data = await res.json();
        if (cancelled) return;
        if (data.status === "complete") {
          setStatus("complete");
          setImageUrl(data.imageUrl);
          clearInterval(interval);
        } else if (data.status === "failed") {
          setStatus("failed");
          setError(data.error || "Generation failed.");
          clearInterval(interval);
        }
      } catch {
        // keep polling
      }
    }, 2000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [jobId]);

  return { status, imageUrl, error };
}
