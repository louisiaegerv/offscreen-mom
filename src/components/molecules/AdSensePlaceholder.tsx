"use client";

export function AdSensePlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-cream text-sm text-muted-foreground ${className}`}
    >
      AdSense placeholder
    </div>
  );
}
