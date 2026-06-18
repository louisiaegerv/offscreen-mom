"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/atoms/Logo";
import { NavLink } from "@/components/molecules/NavLink";
import { Button } from "@/components/atoms/Button";
import { NAV_LINKS } from "@/lib/constants/site";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { isSignedIn, userId } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!userId) {
      setIsAdmin(false);
      return;
    }
    fetch("/api/me/role")
      .then((res) => (res.ok ? res.json() : { role: null }))
      .then((data) => setIsAdmin(data.role === "admin"))
      .catch(() => setIsAdmin(false));
  }, [userId]);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            aria-label="Open menu"
            className="p-2 text-shadow-grey transition-colors hover:text-sage"
          >
            <Menu className="h-6 w-6" />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="flex flex-col">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
              <Logo className="h-8 w-auto" />
            </Link>
          </div>
          <nav className="flex flex-1 flex-col gap-6 py-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                className="text-lg"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {isAdmin && (
              <>
                <div className="my-2 border-t border-border" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Admin
                </span>
                <NavLink
                  href="/admin/blog"
                  className="text-lg"
                  onClick={() => setOpen(false)}
                >
                  Blog
                </NavLink>
                <NavLink
                  href="/admin/shop"
                  className="text-lg"
                  onClick={() => setOpen(false)}
                >
                  Shop
                </NavLink>
                <NavLink
                  href="/admin/users"
                  className="text-lg"
                  onClick={() => setOpen(false)}
                >
                  Users
                </NavLink>
              </>
            )}
          </nav>
          <div className="flex flex-col gap-3 border-t border-border pt-6">
            {isSignedIn ? (
              <div className="flex items-center gap-3">
                <UserButton />
                <span className="font-medium text-shadow-grey">Account</span>
              </div>
            ) : (
              <>
                <SignInButton>
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button className="w-full">Sign Up</Button>
                </SignUpButton>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
