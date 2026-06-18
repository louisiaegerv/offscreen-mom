import { cn } from "@/lib/utils/cn";

export function Heading({
  as: Tag = "h2",
  children,
  className,
  serif = true,
}: {
  as?: "h1" | "h2" | "h3" | "h4";
  children: React.ReactNode;
  className?: string;
  serif?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "font-bold tracking-tight",
        serif && "font-serif",
        Tag === "h1" && "text-4xl md:text-5xl lg:text-6xl",
        Tag === "h2" && "text-3xl md:text-4xl",
        Tag === "h3" && "text-2xl md:text-3xl",
        Tag === "h4" && "text-xl md:text-2xl",
        className
      )}
    >
      {children}
    </Tag>
  );
}
