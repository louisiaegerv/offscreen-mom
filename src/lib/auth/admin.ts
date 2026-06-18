import { auth } from "@clerk/nextjs/server";
import { getUserRole } from "@/lib/db/queries/userRoles";

export async function isAdmin() {
  const session = await auth();
  console.log("isAdmin check — userId:", session.userId);

  if (!session.userId) return false;

  const role = await getUserRole(session.userId);
  console.log("isAdmin check — role from DB:", role);
  return role === "admin";
}
