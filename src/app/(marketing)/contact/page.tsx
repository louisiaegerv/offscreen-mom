import { Heading } from "@/components/atoms/Heading";
import { Input } from "@/components/atoms/Input";
import { Button } from "@/components/atoms/Button";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4 text-center">Contact</Heading>
      <p className="mb-8 text-center text-muted-foreground">
        Have a question, idea, or just want to say hi? I&apos;d love to hear from you.
      </p>
      <form action="mailto:hello@offscreenmom.com" method="post" encType="text/plain" className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label>
          <Input id="name" name="name" required />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full rounded-md border border-border bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          />
        </div>
        <Button type="submit" className="w-full">Send message</Button>
      </form>
    </div>
  );
}
