import { Heading } from "@/components/atoms/Heading";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <Heading as="h1">Dashboard</Heading>
      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/admin/blog"
          className="rounded-2xl bg-cream p-8 transition-colors hover:bg-warm-orange/20"
        >
          <h2 className="font-serif text-2xl font-semibold">Blog</h2>
          <p className="text-muted-foreground">Manage posts and content.</p>
        </Link>
        <Link
          href="/admin/shop"
          className="rounded-2xl bg-cream p-8 transition-colors hover:bg-warm-orange/20"
        >
          <h2 className="font-serif text-2xl font-semibold">Shop</h2>
          <p className="text-muted-foreground">Manage products and pricing.</p>
        </Link>
        <Link
          href="/admin/users"
          className="rounded-2xl bg-cream p-8 transition-colors hover:bg-warm-orange/20"
        >
          <h2 className="font-serif text-2xl font-semibold">Users</h2>
          <p className="text-muted-foreground">Manage user roles.</p>
        </Link>
      </div>
    </div>
  );
}
