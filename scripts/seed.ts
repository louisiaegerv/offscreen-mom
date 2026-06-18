import { db } from "../src/lib/db";
import {
  posts,
  products,
  activities,
} from "../src/lib/db/schema";
import { SEED_ACTIVITIES } from "../src/lib/constants/activities";

async function seed() {
  console.log("Seeding activities...");
  await db.delete(activities);
  await db.insert(activities).values(SEED_ACTIVITIES);

  console.log("Seeding products...");
  await db.delete(products);
  await db.insert(products).values([
    {
      slug: "scavenger-hunt-bundle",
      name: "Scavenger Hunt Bundle",
      description:
        "A bundle of printable scavenger hunts for indoors, outdoors, road trips, and seasonal adventures.",
      priceCents: 499,
      imageUrl: "/images/placeholder-product.svg",
      downloadUrl: "/downloads/scavenger-hunt-bundle.pdf",
      type: "digital",
      isActive: true,
    },
    {
      slug: "calm-down-corner-kit",
      name: "Calm Down Corner Kit",
      description:
        "Visual calm-down tools, breathing cards, and emotion check-ins to create a cozy regulation space.",
      priceCents: 599,
      imageUrl: "/images/placeholder-product.svg",
      downloadUrl: "/downloads/calm-down-corner-kit.pdf",
      type: "digital",
      isActive: true,
    },
    {
      slug: "daily-routine-charts",
      name: "Daily Routine Charts",
      description:
        "Morning, bedtime, and daily routine charts with picture cards for toddlers and preschoolers.",
      priceCents: 399,
      imageUrl: "/images/placeholder-product.svg",
      downloadUrl: "/downloads/daily-routine-charts.pdf",
      type: "digital",
      isActive: true,
    },
  ]);

  console.log("Seeding posts...");
  await db.delete(posts);
  await db.insert(posts).values([
    {
      slug: "screen-free-activities-adhd-moms",
      title: "Screen-Free Activities for ADHD Moms",
      excerpt:
        "Low-prep, high-engagement activities that work with short attention spans and big energy.",
      mdxContent: `
## Why screen-free matters for ADHD households

Kids with ADHD often crave novelty and movement. Screens can be calming in the moment, but they rarely meet the deeper need for hands-on, sensory-rich play.

## Start with movement

[[callout type="tip"]]
Movement before focused play can help kids regulate. Try a 5-minute dance party or obstacle course first.
[[/callout]]

## Five ideas to try today

1. Sensory bin with rice and scoops
2. Wall painting with water and brushes
3. Timed tidy-up races
4. Nature collecting walks
5. Simple building challenges

[[product id="1"]]

[[affiliate-disclosure]]
      `,
      featuredImage: "/images/placeholder-post.svg",
      metaTitle: "Screen-Free Activities for ADHD Moms | OffscreenMom",
      metaDescription:
        "Low-prep, high-engagement screen-free activities for ADHD households.",
      status: "published",
      publishedAt: new Date("2024-05-01"),
    },
    {
      slug: "best-activities-toddler-twins",
      title: "Best Activities for Toddler Twins",
      excerpt:
        "Simple ideas that keep two busy toddlers happily occupied at the same time.",
      mdxContent: `
## Twin life is its own sport

When you have two toddlers, every activity needs to be safe, simple, and engaging enough to keep both hands busy.

## Parallel play wins

Toddlers often play side-by-side. Set out duplicates of the same toy or activity so no one has to share.

[[callout type="note"]]
Outdoor time is magic for twins. A small yard or patio can become an entire morning of exploration.
[[/callout]]

[[product id="2"]]

[[affiliate-disclosure]]
      `,
      featuredImage: "/images/placeholder-post.svg",
      metaTitle: "Best Activities for Toddler Twins | OffscreenMom",
      metaDescription: "Simple, engaging activities for toddler twins.",
      status: "published",
      publishedAt: new Date("2024-05-08"),
    },
    {
      slug: "why-i-stopped-searching-pinterest",
      title: "Why I Stopped Searching Pinterest",
      excerpt:
        "The moment I realized my kids needed my presence more than a perfect activity.",
      mdxContent: `
## The Pinterest trap

I spent more time scrolling than playing. Every activity looked beautiful, but the prep was exhausting and the kids lost interest in minutes.

## Less is more

Now I keep a short list of go-to activities that require almost no setup. The real magic is showing up, not the supplies.

[[callout type="warning"]]
Perfection is not the goal. Connection is.
[[/callout]]

[[product id="3"]]

[[affiliate-disclosure]]
      `,
      featuredImage: "/images/placeholder-post.svg",
      metaTitle: "Why I Stopped Searching Pinterest | OffscreenMom",
      metaDescription:
        "How one mom traded Pinterest perfection for real-life connection.",
      status: "published",
      publishedAt: new Date("2024-05-15"),
    },
  ]);

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
