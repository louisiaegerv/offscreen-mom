import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import { Download } from "lucide-react";

export const metadata = {
  title: "Free Download",
};

export default function FreebiePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4">30 Screen-Free Activity Ideas</Heading>
      <p className="mb-8 text-muted-foreground">
        Grab this free printable packed with quick, low-prep activities for kids of all
        ages. No screens required.
      </p>
      <div className="mb-8 rounded-2xl bg-cream p-8">
        <p className="mb-4 text-sm text-muted-foreground">Enter your email to get instant access.</p>
        <NewsletterForm source="freebie" />
      </div>
      <Button variant="warm" size="lg" className="gap-2">
        <Download className="h-5 w-5" />
        Download PDF
      </Button>
    </div>
  );
}
