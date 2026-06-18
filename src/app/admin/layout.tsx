import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth/admin";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await isAdmin();
  if (!admin) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="hidden border-r border-border bg-cream p-6 md:block md:w-64">
        <Link href="/admin" className="mb-8 block font-serif text-xl font-bold">Admin</Link>
        <nav className="space-y-2">
          <Link href="/admin/blog" className="block rounded-md px-3 py-2 hover:bg-porcelain">Blog</Link>
          <Link href="/admin/shop" className="block rounded-md px-3 py-2 hover:bg-porcelain">Shop</Link>
          <Link href="/admin/users" className="block rounded-md px-3 py-2 hover:bg-porcelain">Users</Link>
        </nav>
        <div className="mt-8">
          <UserButton />
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
