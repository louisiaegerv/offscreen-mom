import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

const productSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  priceCents: z.number().int().positive(),
  imageUrl: z.string().optional(),
  downloadUrl: z.string().optional(),
  affiliateUrl: z.string().optional(),
  type: z.enum(["digital", "physical"]),
  isActive: z.boolean().default(true),
});

export async function GET() {
  const all = await db.select().from(products).orderBy(products.id);
  return NextResponse.json(all);
}

export async function POST(req: NextRequest) {
  const body = productSchema.parse(await req.json());
  const [product] = await db.insert(products).values(body).returning();
  return NextResponse.json(product);
}

export async function PUT(req: NextRequest) {
  const { id, ...body } = productSchema
    .extend({ id: z.number() })
    .parse(await req.json());
  await db.update(products).set(body).where(eq(products.id, id));
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = parseInt(searchParams.get("id") || "", 10);
  await db.delete(products).where(eq(products.id, id));
  return NextResponse.json({ success: true });
}
