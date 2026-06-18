"use client";

import Image from "next/image";
import { Button } from "@/components/atoms/Button";
import { Download, Printer, Loader2 } from "lucide-react";

export function ColoringResult({
  imageUrl,
  status,
  error,
}: {
  imageUrl: string | null;
  status: "pending" | "complete" | "failed";
  error: string | null;
}) {
  if (status === "pending") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-cream p-12 text-center">
        <Loader2 className="mb-4 h-10 w-10 animate-spin text-sage" />
        <p className="text-muted-foreground">Creating your coloring page... This may take a moment.</p>
      </div>
    );
  }

  if (status === "failed" || !imageUrl) {
    return (
      <div className="rounded-2xl bg-red-50 p-8 text-center text-red-700">
        <p className="font-semibold">Oops, something went wrong.</p>
        <p className="text-sm">{error || "Please try again in a few moments."}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 text-center">
      <div className="relative mx-auto mb-6 aspect-square w-full max-w-md overflow-hidden rounded-xl bg-cream">
        <Image
          src={imageUrl}
          alt="Generated coloring page"
          fill
          className="object-contain"
        />
      </div>
      <div className="flex justify-center gap-4">
        <a href={imageUrl} download target="_blank" rel="noopener noreferrer">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Download
          </Button>
        </a>
        <Button onClick={() => window.print()} className="gap-2">
          <Printer className="h-4 w-4" /> Print
        </Button>
      </div>
    </div>
  );
}
