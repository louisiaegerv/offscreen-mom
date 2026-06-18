import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "../src/lib/db/schema";

const localClient = createClient({ url: "file:./local.db" });
const localDb = drizzle(localClient, { schema });

async function main() {
  const activities = await localDb.query.activities.findMany();
  const posts = await localDb.query.posts.findMany();
  const products = await localDb.query.products.findMany();
  const subscribers = await localDb.query.subscribers.findMany();
  const users = await localDb.query.users.findMany();
  const userRoles = await localDb.query.userRoles.findMany();
  const orders = await localDb.query.orders.findMany();
  const orderItems = await localDb.query.orderItems.findMany();
  const coloringJobs = await localDb.query.coloringJobs.findMany();
  const usageTracking = await localDb.query.usageTracking.findMany();

  console.log({
    activities: activities.length,
    posts: posts.length,
    products: products.length,
    subscribers: subscribers.length,
    users: users.length,
    userRoles: userRoles.length,
    orders: orders.length,
    orderItems: orderItems.length,
    coloringJobs: coloringJobs.length,
    usageTracking: usageTracking.length,
  });

  console.log("\nSample activities:");
  console.log(JSON.stringify(activities.slice(0, 2), null, 2));

  await localClient.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
