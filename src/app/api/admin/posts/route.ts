import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { posts } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";

const postSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string().optional(),
  mdxContent: z.string().min(1),
  featuredImage: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  status: z.enum(["draft", "published"]),
});

function getPublishedAt(status: "draft" | "published", existingDate?: Date | null) {
  if (status === "draft") return null;
  return existingDate ?? new Date();
}

export async function GET() {
  const allPosts = await db.select().from(posts).orderBy(desc(posts.updatedAt));
  return NextResponse.json(allPosts);
}

export async function POST(req: NextRequest) {
  const body = postSchema.parse(await req.json());
  const [post] = await db
    .insert(posts)
    .values({
      ...body,
      publishedAt: getPublishedAt(body.status),
    })
    .returning();
  return NextResponse.json(post);
}

export async function PUT(req: NextRequest) {
  const { id, ...body } = postSchema
    .extend({ id: z.number() })
    .parse(await req.json());
  const [existing] = await db
    .select({ publishedAt: posts.publishedAt })
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);
  await db
    .update(posts)
    .set({
      ...body,
      publishedAt: getPublishedAt(body.status, existing?.publishedAt),
    })
    .where(eq(posts.id, id));
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = parseInt(searchParams.get("id") || "", 10);
  await db.delete(posts).where(eq(posts.id, id));
  return NextResponse.json({ success: true });
}
