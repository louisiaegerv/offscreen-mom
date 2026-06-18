"use client";

import { useState } from "react";

interface User {
  id: number;
  clerkId: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
  createdAt: Date | null;
  role: string | null;
}

interface UserRoleListProps {
  users: User[];
}

export function UserRoleList({ users }: UserRoleListProps) {
  const [items, setItems] = useState(users);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function updateRole(clerkId: string, role: string) {
    setLoadingId(clerkId);
    try {
      const res = await fetch("/api/admin/users/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: clerkId, role }),
      });

      if (!res.ok) throw new Error("Failed to update role");

      setItems((prev) =>
        prev.map((u) => (u.clerkId === clerkId ? { ...u, role } : u))
      );
    } catch (error) {
      console.error(error);
      alert("Failed to update role");
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border">
          <tr className="text-muted-foreground">
            <th className="py-2 pr-4">User</th>
            <th className="py-2 pr-4">Email</th>
            <th className="py-2 pr-4">Joined</th>
            <th className="py-2 pr-4">Role</th>
            <th className="py-2">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.map((user) => (
            <tr key={user.clerkId}>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-3">
                  {user.imageUrl ? (
                    <img
                      src={user.imageUrl}
                      alt=""
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-xs font-bold">
                      {user.firstName?.[0] ?? user.email?.[0] ?? "?"}
                    </div>
                  )}
                  <span className="font-medium">
                    {user.firstName} {user.lastName}
                  </span>
                </div>
              </td>
              <td className="py-3 pr-4 text-muted-foreground">{user.email}</td>
              <td className="py-3 pr-4 text-muted-foreground">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "—"}
              </td>
              <td className="py-3 pr-4">
                <span className="rounded-full bg-cream px-2 py-1 text-xs font-medium">
                  {user.role ?? "user"}
                </span>
              </td>
              <td className="py-3">
                <select
                  value={user.role ?? "user"}
                  disabled={loadingId === user.clerkId}
                  onChange={(e) => updateRole(user.clerkId, e.target.value)}
                  className="rounded-md border border-border bg-white px-2 py-1 text-sm"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
