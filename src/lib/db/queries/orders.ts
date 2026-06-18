import { db } from "../index";
import { orders, orderItems } from "../schema";
import { eq } from "drizzle-orm";

export async function createOrder(data: {
  email: string;
  stripeCheckoutSessionId: string;
  totalCents: number;
  items: { productId: number; priceCents: number }[];
}) {
  const [order] = await db
    .insert(orders)
    .values({
      email: data.email,
      stripeCheckoutSessionId: data.stripeCheckoutSessionId,
      totalCents: data.totalCents,
    })
    .returning({ id: orders.id });

  await db.insert(orderItems).values(
    data.items.map((item) => ({
      orderId: order.id,
      productId: item.productId,
      priceCents: item.priceCents,
    }))
  );

  return order;
}

export async function markOrderComplete(sessionId: string) {
  await db
    .update(orders)
    .set({ status: "complete" })
    .where(eq(orders.stripeCheckoutSessionId, sessionId));
}

export async function getOrderBySessionId(sessionId: string) {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.stripeCheckoutSessionId, sessionId))
    .limit(1);
  return order;
}
