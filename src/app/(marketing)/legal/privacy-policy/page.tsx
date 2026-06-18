import { Heading } from "@/components/atoms/Heading";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-8">Privacy Policy</Heading>
      <div className="space-y-6 text-muted-foreground">
        <p>Last updated: {new Date().toLocaleDateString()}.</p>
        <p>
          OffscreenMom respects your privacy. This policy explains what information we
          collect, how we use it, and how we protect it.
        </p>
        <h2 className="font-serif text-xl font-semibold">Information We Collect</h2>
        <p>
          We collect information you voluntarily provide, such as your email address when
          subscribing to our newsletter or purchasing products. We also use cookies and
          analytics tools to understand how visitors use our site.
        </p>
        <h2 className="font-serif text-xl font-semibold">How We Use Information</h2>
        <p>
          We use your information to deliver content, process orders, respond to
          inquiries, and improve our website. We do not sell your personal information.
        </p>
        <h2 className="font-serif text-xl font-semibold">Cookies</h2>
        <p>
          We use cookies to enhance your experience and serve relevant advertising. You
          can disable cookies in your browser settings.
        </p>
        <h2 className="font-serif text-xl font-semibold">Contact</h2>
        <p>If you have questions, email hello@offscreenmom.com.</p>
      </div>
    </div>
  );
}
