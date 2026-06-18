import { cn } from "@/lib/utils/cn";

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "prose prose-stone max-w-none font-sans",
        "prose-headings:font-serif prose-headings:text-shadow-grey",
        "prose-a:text-sage prose-a:no-underline hover:prose-a:underline",
        "prose-strong:text-shadow-grey",
        "prose-blockquote:border-l-sage prose-blockquote:italic",
        className
      )}
    >
      {children}
    </div>
  );
}
