import Link from "next/link";
import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { cn } from "@/lib/utils/cn";

export function ToolCard({
  icon,
  title,
  description,
  cta,
  href,
  className,
  image,
  imageAlt,
  imagePosition = "left",
  tags,
  theme = "cream",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  href: string;
  className?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  tags?: string[];
  theme?: "cream" | "peach";
}) {
  const content = (
    <>
      <div
        className={cn(
          "mb-4 hidden lg:inline-flex rounded-full p-3 [&_svg]:text-white",
          theme === "peach" ? "bg-warm-orange" : "bg-shadow-grey"
        )}
      >
        {icon}
      </div>
      <Heading as="h3" className="mb-2 text-2xl">
        {title}
      </Heading>
      <p className="mb-6 text-muted-foreground">{description}</p>
      <Link href={href}>
        <Button variant="primary" className="text-sm md:text-xs lg:text-sm">{cta}</Button>
      </Link>
    </>
  );

  return (
    <div
      className={cn(
        "shadow-lg relative overflow-hidden rounded-2xl p-6 md:p-8",
        theme === "peach" ? "bg-soft-peach" : "bg-cream",
        className
      )}
    >
      {image ? (
        <div
          className={cn(
            "flex flex-col items-center gap-8 md:flex-row",
            imagePosition === "right" && "md:flex-row-reverse"
          )}
        >
          <div className="flex-1">
            <Image
              src={image}
              alt={imageAlt || title}
              width={400}
              height={500}
              className="mx-auto w-full max-w-[320px] object-contain md:max-w-none"
            />
          </div>
          <div className="flex-1">{content}</div>
        </div>
      ) : tags ? (
        <div className="flex flex-col items-center gap-8 md:flex-row">
          <div className="flex-1">{content}</div>
          <div className="flex flex-1 flex-col items-center gap-3 md:items-end">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-2xl bg-white px-5 py-2.5 text-sm font-medium text-shadow-grey shadow-sm"
              >
                {tag}
              </span>
            ))}
            <svg
              className="mt-2 h-6 w-16 text-shadow-grey/50"
              viewBox="0 0 80 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 16C14 4 26 4 36 16C46 28 58 28 68 16C78 4 76 4 76 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      ) : (
        content
      )}
    </div>
  );
}
