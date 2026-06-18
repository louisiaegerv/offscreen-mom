"use client";

import { useState } from "react";
import { Heading } from "@/components/atoms/Heading";
import { ColoringForm } from "@/components/organisms/ColoringForm";
import { ColoringResult } from "@/components/organisms/ColoringResult";
import { useColoringJob } from "@/hooks/useColoringJob";
import { ColoringFormData } from "@/lib/ai/promptBuilder";

export default function ColoringPageClient() {
  const [jobId, setJobId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { status, imageUrl, error: jobError } = useColoringJob(jobId);

  async function handleSubmit(data: ColoringFormData) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/coloring/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) {
        setError(result.error || "Failed to start generation.");
      } else {
        setJobId(result.jobId);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4 text-center">Coloring Page Generator</Heading>
      <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
        Choose from curated themes and options to create a child-safe coloring page in
        seconds.
      </p>

      <ColoringForm onSubmit={handleSubmit} isLoading={submitting} />

      {(jobId || error) && (
        <div className="mt-10">
          {error && (
            <div className="rounded-2xl bg-red-50 p-6 text-center text-red-700">{error}</div>
          )}
          {jobId && (
            <ColoringResult status={status} imageUrl={imageUrl} error={jobError} />
          )}
        </div>
      )}
    </div>
  );
}
