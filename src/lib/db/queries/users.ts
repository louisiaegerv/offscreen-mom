import { db } from "../index";
import { users } from "../schema";
import { eq } from "drizzle-orm";

export interface ClerkUserPayload {
  id: string;
  email_addresses?: { email_address: string; id: string }[];
  primary_email_address_id?: string;
  first_name?: string | null;
  last_name?: string | null;
  image_url?: string | null;
}

function getPrimaryEmail(payload: ClerkUserPayload): string | null {
  if (!payload.email_addresses || !payload.primary_email_address_id) return null;
  const primary = payload.email_addresses.find(
    (e) => e.id === payload.primary_email_address_id
  );
  return primary?.email_address ?? payload.email_addresses[0]?.email_address ?? null;
}

export async function upsertUser(payload: ClerkUserPayload): Promise<void> {
  const email = getPrimaryEmail(payload);
  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.clerkId, payload.id))
    .limit(1);

  const now = new Date();
  const values = {
    clerkId: payload.id,
    email,
    firstName: payload.first_name ?? null,
    lastName: payload.last_name ?? null,
    imageUrl: payload.image_url ?? null,
    updatedAt: now,
  };

  if (existing.length > 0) {
    await db.update(users).set(values).where(eq(users.clerkId, payload.id));
  } else {
    await db.insert(users).values({ ...values, createdAt: now });
  }
}

export async function deleteUserByClerkId(clerkId: string): Promise<void> {
  await db.delete(users).where(eq(users.clerkId, clerkId));
}

export async function getUsers(): Promise<(typeof users.$inferSelect)[]> {
  return db.select().from(users).orderBy(users.createdAt);
}

export async function getUserByClerkId(
  clerkId: string
): Promise<(typeof users.$inferSelect) | undefined> {
  const [row] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  return row;
}
