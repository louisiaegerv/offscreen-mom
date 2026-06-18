import { db } from "../index";
import { coloringJobs } from "../schema";
import { eq } from "drizzle-orm";

export async function getColoringJobById(id: number) {
  const [job] = await db.select().from(coloringJobs).where(eq(coloringJobs.id, id)).limit(1);
  return job;
}

export async function createColoringJob(data: {
  userId?: string;
  ip?: string;
  prompt: string;
}) {
  const [job] = await db.insert(coloringJobs).values(data).returning({ id: coloringJobs.id });
  return job;
}

export async function updateColoringJob(
  id: number,
  data: Partial<typeof coloringJobs.$inferInsert>
) {
  await db.update(coloringJobs).set(data).where(eq(coloringJobs.id, id));
}
