import { Heading } from "@/components/atoms/Heading";
import { AffiliateDisclosure } from "@/components/molecules/AffiliateDisclosure";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-8">About OffscreenMom</Heading>
      <div className="space-y-6 text-lg text-muted-foreground">
        <p>
          Hi, I&apos;m Nadia — a twin mom building this little corner of the internet during
          nap time. OffscreenMom exists because I was tired of the screen-time battles,
          the Pinterest rabbit holes, and the guilt that came with not having a plan.
        </p>
        <p>
          I believe childhood is meant to be lived offline: messy hands, fort building,
          sidewalk chalk, and the kind of connection that doesn&apos;t come through a device.
          But I also know parents are exhausted. That&apos;s why every resource here is
          designed to be simple, doable, and genuinely useful.
        </p>
        <p>
          OffscreenMom is a collection of printables, activity ideas, and tools built
          from real-life experience. My goal is to help you spend less time searching and
          more time making memories.
        </p>
        <p>Thanks for being here. Let&apos;s make life a little more offscreen, together.</p>
      </div>
      <div className="mt-12">
        <AffiliateDisclosure />
      </div>
    </div>
  );
}
