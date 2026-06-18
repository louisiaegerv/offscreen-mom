import { Hero } from "@/components/organisms/Hero";
import { FeaturesGrid } from "@/components/organisms/FeaturesGrid";
import { ToolsShowcase } from "@/components/organisms/ToolsShowcase";
import { ShopShowcase } from "@/components/organisms/ShopShowcase";
import { BlogShowcase } from "@/components/organisms/BlogShowcase";
import { NewsletterBanner } from "@/components/organisms/NewsletterBanner";
import { CookieConsent } from "@/components/molecules/CookieConsent";
import { getLatestProducts } from "@/lib/db/queries/products";
import { getLatestPosts } from "@/lib/db/queries/posts";

export default async function HomePage() {
  const [products, posts] = await Promise.all([
    getLatestProducts(3),
    getLatestPosts(3),
  ]);

  return (
    <>
      <Hero />
      <FeaturesGrid />
      <ToolsShowcase />
      <ShopShowcase products={products} />
      <BlogShowcase posts={posts} />
      <NewsletterBanner />
      <CookieConsent />
    </>
  );
}
