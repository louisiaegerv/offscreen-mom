import { db } from "../index";
import { userRoles } from "../schema";
import { eq } from "drizzle-orm";

export async function getUserRole(userId: string): Promise<string | undefined> {
  const [row] = await db
    .select({ role: userRoles.role })
    .from(userRoles)
    .where(eq(userRoles.userId, userId))
    .limit(1);
  return row?.role;
}

export async function setUserRole(userId: string, role: string): Promise<void> {
  const existing = await getUserRole(userId);
  if (existing) {
    await db
      .update(userRoles)
      .set({ role, updatedAt: new Date() })
      .where(eq(userRoles.userId, userId));
  } else {
    await db.insert(userRoles).values({ userId, role });
  }
}

export async function removeUserRole(userId: string): Promise<void> {
  await db.delete(userRoles).where(eq(userRoles.userId, userId));
}
