import { Heart, Download, Leaf, Sparkles } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Mom-created",
    description: "Thoughtful resources for real life.",
    color: "text-warm-orange",
  },
  {
    icon: Download,
    title: "Instant access",
    description: "Print, use, and enjoy right away.",
    color: "text-shadow-grey",
  },
  {
    icon: Leaf,
    title: "Encourages connection",
    description: "Simple ways to build memories together.",
    color: "text-sage",
  },
  {
    icon: Sparkles,
    title: "Save time & energy",
    description: "Everything you need in one place.",
    color: "text-warm-orange",
  },
];

export function FeaturesGrid() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid justify-center max-w-7xl gap-10 md:gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:divide-x-2 lg:divide-cream lg:px-8">
        {features.map((feature) => (
          <div key={feature.title} className="flex items-start gap-4">
            <div className="w-12 shrink-0">
              <feature.icon className={`h-12 w-12 ${feature.color}`} />
            </div>
            <div>
              <p className="text-lg font-bold">{feature.title}</p>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
