import { Heading } from "@/components/atoms/Heading";

export const metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-8">Terms of Use</Heading>
      <div className="space-y-6 text-muted-foreground">
        <p>Last updated: {new Date().toLocaleDateString()}.</p>
        <p>
          By accessing or using OffscreenMom, you agree to these terms. If you do not
          agree, please do not use the site.
        </p>
        <h2 className="font-serif text-xl font-semibold">Use of Content</h2>
        <p>
          All content on this site is for personal, non-commercial use unless otherwise
          stated. You may not reproduce, distribute, or sell our digital products
          without written permission.
        </p>
        <h2 className="font-serif text-xl font-semibold">Disclaimer</h2>
        <p>
          Activities and resources are provided for informational purposes. Always
          supervise children and use your own judgment regarding safety and
          age-appropriateness.
        </p>
        <h2 className="font-serif text-xl font-semibold">Changes</h2>
        <p>We may update these terms at any time. Continued use means you accept the changes.</p>
      </div>
    </div>
  );
}
