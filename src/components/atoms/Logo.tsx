import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/offscreen-mom-logo.webp"
      alt="OffscreenMom"
      width={160}
      height={40}
      className={className}
      priority
    />
  );
}
