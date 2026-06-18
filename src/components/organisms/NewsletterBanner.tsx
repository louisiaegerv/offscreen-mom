import { Mail, Heart } from "lucide-react";
import { Heading } from "@/components/atoms/Heading";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";

export function NewsletterBanner() {
  return (
    <section className="bg-warm-orange/20 py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
        <div className="flex-1">
          <Mail className="mb-4 h-10 w-10 text-shadow-grey" />
          <Heading as="h2" className="mb-2 text-2xl md:text-3xl">
            Let&apos;s make life more offscreen.
          </Heading>
          <p className="text-muted-foreground">
            Get free printables, tips, and encouragement sent straight to your inbox.
          </p>
        </div>
        <div className="relative flex-1">
          <NewsletterForm source="banner" />
          <Heart className="absolute -right-4 -top-4 hidden h-8 w-8 text-warm-orange lg:block" />
        </div>
      </div>
    </section>
  );
}
