import { Heading } from "@/components/atoms/Heading";
import { ToolCard } from "@/components/molecules/ToolCard";
import { Palette, Lightbulb } from "lucide-react";

export const metadata = {
  title: "Tools",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4 text-center">Free Tools</Heading>
      <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
        Simple tools to help you create screen-free moments without the overwhelm.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <ToolCard
          icon={<Palette className="h-6 w-6 text-shadow-grey" />}
          title="Coloring Page Generator"
          description="Create custom coloring pages in seconds. Choose a theme, add text, and print."
          cta="Create coloring page"
          href="/tools/coloring"
        />
        <ToolCard
          icon={<Lightbulb className="h-6 w-6 text-shadow-grey" />}
          title="Activity Generator"
          description="Get fun, age-appropriate activity ideas in seconds based on your needs."
          cta="Generate activity"
          href="/tools/activity"
        />
      </div>
    </div>
  );
}
