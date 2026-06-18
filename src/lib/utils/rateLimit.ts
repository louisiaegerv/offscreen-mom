import { db } from "../db";
import { usageTracking } from "../db/schema";
import { eq } from "drizzle-orm";

export async function checkRateLimit(
  key: string,
  opts: { maxRequests: number; windowMs: number }
) {
  const now = new Date();
  const [record] = await db
    .select()
    .from(usageTracking)
    .where(eq(usageTracking.key, key))
    .limit(1);

  if (!record) {
    await db.insert(usageTracking).values({ key, freeGenerationsToday: 1, lastReset: now });
    return { allowed: true, remaining: opts.maxRequests - 1 };
  }

  const windowStart = new Date(now.getTime() - opts.windowMs);
  const shouldReset = !record.lastReset || record.lastReset < windowStart;

  if (shouldReset) {
    await db
      .update(usageTracking)
      .set({ freeGenerationsToday: 1, lastReset: now })
      .where(eq(usageTracking.key, key));
    return { allowed: true, remaining: opts.maxRequests - 1 };
  }

  if (record.freeGenerationsToday >= opts.maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  await db
    .update(usageTracking)
    .set({ freeGenerationsToday: record.freeGenerationsToday + 1 })
    .where(eq(usageTracking.key, key));

  return {
    allowed: true,
    remaining: opts.maxRequests - record.freeGenerationsToday - 1,
  };
}
