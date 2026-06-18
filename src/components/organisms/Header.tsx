"use client";

import Link from "next/link";
import { ShoppingBag, UserCircle } from "lucide-react";
import { Logo } from "@/components/atoms/Logo";
import { NavLink } from "@/components/molecules/NavLink";
import { MobileMenu } from "@/components/molecules/MobileMenu";
import { NAV_LINKS } from "@/lib/constants/site";
import { useCart } from "@/hooks/useCart";
import { useAuth, SignInButton, UserButton } from "@clerk/nextjs";

export function Header() {
  const { totalItems } = useCart();
  const { isSignedIn } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-porcelain/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Logo className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/shop/cart"
            className="relative p-2 text-shadow-grey transition-colors hover:text-sage"
            aria-label="Cart"
          >
            <ShoppingBag className="h-6 w-6" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-warm-orange text-xs font-bold text-shadow-grey">
                {totalItems}
              </span>
            )}
          </Link>
          <div className="hidden items-center lg:flex">
            {isSignedIn ? (
              <UserButton />
            ) : (
              <SignInButton>
                <button
                  aria-label="Sign in"
                  className="p-2 text-shadow-grey transition-colors hover:text-sage"
                >
                  <UserCircle className="h-6 w-6" />
                </button>
              </SignInButton>
            )}
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
