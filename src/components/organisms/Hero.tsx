import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { Download, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-porcelain">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24 sm:px-6 lg:px-8">
        {/* Text content */}
        <div className="space-y-8">
          <h1 className="leading-[1.1] text-6xl">
            Real life resources for intentional{" "}
            <span className="relative inline-block italic">
              screen-free moments.
              <Image
                src="/images/hero-sparkle.webp"
                alt=""
                width={40}
                height={40}
                className="relative inline -top-4"
                aria-hidden="true"
              />
            </span>
          </h1>
          <p className="max-w-md text-lg text-muted-foreground">
            Printables, activities, and tools to help you connect, create, and make
            memories that matter.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/freebie">
              <Button variant="primary" size="lg" className="gap-2 uppercase">
                Get your free download
                <Download className="h-5 w-5" />
              </Button>
            </Link>
            
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-sage" />
            Built by a twin mom. For every parent who needs it now.
          </div>
        </div>

        {/* Lead magnet visual composition */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-lg md:aspect-auto md:h-[620px] md:max-w-3xl">
          <div className="relative h-full w-full">
            

            {/* Lead magnet cover image */}
            <div className="absolute left-[15%] top-1/2 z-30 h-[82%] w-[50%] -translate-y-1/2 md:left-[8%] xl:h-[400px] 2xl:h-[500px] xl:w-[300px] 2xl:w-[400px]">
              <div className="animate-float h-full w-full">
                <div className="h-full w-full -rotate-6 overflow-hidden rounded-lg shadow-lg md:-rotate-8">
                  <Image
                    src="/lead-magnet-cover.webp"
                    alt="50 Screen-Free Activity Ideas cover"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Accent backing layer behind the cover */}
            <div className="absolute left-[16%] top-1/2 z-20 h-[82%] w-[52%] -translate-y-1/2 md:left-[10%] xl:h-[390px] 2xl:h-[490px] xl:w-[300px] 2xl:w-[400px]">
              <div className="animate-float h-full w-full">
                <div className="h-full w-full -rotate-3 rounded-lg bg-warm-orange md:-rotate-6" />
              </div>
            </div>

            {/* Lead magnet inside page image */}
            <div className="absolute left-[38%] top-1/2 z-15 h-[82%] w-[50%] -translate-y-1/2 md:left-[40%] xl:h-[400px] 2xl:h-[500px] xl:w-[300px] 2xl:w-[400px]">
              <div className="animate-float h-full w-full [animation-delay:1.5s]">
                <div className="h-full w-full rotate-6 overflow-hidden rounded-lg shadow-lg md:rotate-8">
                  <Image
                    src="/lead-magnet-page.webp"
                    alt="50 Screen-Free Activity Ideas inside page"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Free download badge */}
            <div className="absolute bottom-[5%] right-[5%] z-40 flex h-20 w-20  flex-col items-center justify-center rounded-full bg-warm-orange text-center text-[10px] font-bold uppercase leading-tight text-white shadow-lg 2xl:bottom-[1%] 2xl:right-[-10%] md:h-[150px] md:w-[150px] md:text-lg">
              <span>Free</span>
              <span>Download</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
