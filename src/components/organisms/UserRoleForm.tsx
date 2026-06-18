"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button";

export function UserRoleForm() {
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("admin");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/users/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role }),
      });

      if (!res.ok) throw new Error("Failed to update role");
      setMessage(`Role updated to ${role}`);
      setUserId("");
    } catch {
      setMessage("Error updating role");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <div>
        <label htmlFor="userId" className="block text-sm font-medium">
          Clerk User ID
        </label>
        <input
          id="userId"
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
          className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm"
          placeholder="user_..."
        />
      </div>
      <div>
        <label htmlFor="role" className="block text-sm font-medium">
          Role
        </label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mt-1 w-full rounded-md border border-border bg-white px-3 py-2 text-sm"
        >
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>
      <Button type="submit" isLoading={loading}>Update Role</Button>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </form>
  );
}
