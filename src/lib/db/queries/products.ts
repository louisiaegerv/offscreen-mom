import { db } from "../index";
import { products } from "../schema";
import { eq, desc } from "drizzle-orm";
import { Product } from "@/types";

export async function getActiveProducts(): Promise<Product[]> {
  return db.select().from(products).where(eq(products.isActive, true)).orderBy(desc(products.createdAt));
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const [product] = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return product;
}

export async function getLatestProducts(limit: number): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt))
    .limit(limit);
}
