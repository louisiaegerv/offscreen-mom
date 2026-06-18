import { cn } from "@/lib/utils/cn";

export function Pill({
  children,
  className,
  active,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "bg-sage text-white"
          : "bg-cream text-shadow-grey hover:bg-warm-orange/30",
        className
      )}
    >
      {children}
    </span>
  );
}
