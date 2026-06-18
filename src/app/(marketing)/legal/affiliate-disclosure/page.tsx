import { Heading } from "@/components/atoms/Heading";
import { AffiliateDisclosure } from "@/components/molecules/AffiliateDisclosure";

export const metadata = {
  title: "Affiliate Disclosure",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-8">Affiliate Disclosure</Heading>
      <AffiliateDisclosure />
      <p className="mt-6 text-muted-foreground">
        Some links on OffscreenMom are affiliate links. If you click a link and make a
        purchase, we may earn a small commission at no extra cost to you. We only
        recommend products we genuinely believe in.
      </p>
    </div>
  );
}
