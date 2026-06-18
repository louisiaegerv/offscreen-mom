import { Heading } from "@/components/atoms/Heading";
import { ToolCard } from "@/components/molecules/ToolCard";
import { Palette, Pencil } from "lucide-react";

export function ToolsShowcase() {
  return (
    <section className="bg-porcelain py-20">
      <div className="mx-auto lg:max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[230px] md:max-w-5xl">
          <p className="mb-4 text-center text-lg font-bold uppercase tracking-widest  text-warm-orange">
            Tools
          </p>
          <Heading as="h2" className="mb-4 text-center">
            Helpful tools for busy moms
          </Heading>
          <p className="mx-auto mb-12 max-w-xl text-center text-muted-foreground">
            Make meaningful moments easier with our free tools.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <ToolCard
            icon={<Palette className="h-6 w-6" />}
            title="Coloring Page Generator"
            description="Create custom coloring pages in seconds. Choose a theme, add text, and print!"
            cta="CREATE COLORING PAGE"
            href="/tools/coloring"
            image="/images/dino-coloring-page2.webp"
            imageAlt="Dinosaur coloring page with crayons"
          />
          <ToolCard
            icon={<Pencil className="h-6 w-6" />}
            title="Activity Generator"
            description="Get fun, age-appropriate activity ideas in seconds based on your needs."
            cta="GENERATE ACTIVITY"
            href="/tools/activity"
            image="/images/activity-preview.webp"
            imageAlt="Activity category tags"
            imagePosition="right"
            theme="peach"
          />
        </div>
      </div>
    </section>
  );
}
