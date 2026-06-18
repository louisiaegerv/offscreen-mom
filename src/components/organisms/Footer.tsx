import Link from "next/link";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants/site";
import { Logo } from "@/components/atoms/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo className="h-8 w-auto" />
            <p className="text-sm text-muted-foreground">
              Printables, activities, and tools to help you connect, create, and make
              memories that matter.
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-serif font-semibold">Explore</h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-sage">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-serif font-semibold">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/legal/privacy-policy" className="text-muted-foreground hover:text-sage">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms-of-use" className="text-muted-foreground hover:text-sage">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/legal/affiliate-disclosure" className="text-muted-foreground hover:text-sage">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif font-semibold">Stay in touch</h4>
            <NewsletterForm />
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-sage"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} OffscreenMom. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
