import { createClient } from "@libsql/client";
import { createClient as createRemoteClient } from "@libsql/client/web";
import { drizzle } from "drizzle-orm/libsql";
import fs from "fs";
import path from "path";
import * as schema from "../src/lib/db/schema";

const envLocalPath = path.join(process.cwd(), ".env.local");
const envDevPath = path.join(process.cwd(), ".env.development.local");

function loadEnvFile(filePath: string) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split("\n");
    for (const line of lines) {
      const match = line.match(/^([^=]+)=(.*)$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
      }
    }
  }
}

loadEnvFile(envLocalPath);
loadEnvFile(envDevPath);

const TURSO_URL = process.env.TURSO_DATABASE_URL;
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN;

if (!TURSO_URL || !TURSO_TOKEN) {
  console.error("Error: TURSO_DATABASE_URL and TURSO_AUTH_TOKEN must be set");
  process.exit(1);
}

const localClient = createClient({ url: "file:./local.db" });
const localDb = drizzle(localClient, { schema });

const remoteClient = createRemoteClient({
  url: TURSO_URL,
  authToken: TURSO_TOKEN,
});
const remoteDb = drizzle(remoteClient, { schema });

async function sync() {
  console.log("Reading data from local.db...");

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

  console.log("Syncing to Turso...");

  if (activities.length > 0) {
    await remoteDb.insert(schema.activities).values(activities).onConflictDoNothing();
    console.log(`  activities: ${activities.length}`);
  }

  if (posts.length > 0) {
    await remoteDb.insert(schema.posts).values(posts).onConflictDoNothing();
    console.log(`  posts: ${posts.length}`);
  }

  if (products.length > 0) {
    await remoteDb.insert(schema.products).values(products).onConflictDoNothing();
    console.log(`  products: ${products.length}`);
  }

  if (subscribers.length > 0) {
    await remoteDb.insert(schema.subscribers).values(subscribers).onConflictDoNothing();
    console.log(`  subscribers: ${subscribers.length}`);
  }

  if (users.length > 0) {
    await remoteDb.insert(schema.users).values(users).onConflictDoNothing();
    console.log(`  users: ${users.length}`);
  }

  if (userRoles.length > 0) {
    await remoteDb.insert(schema.userRoles).values(userRoles).onConflictDoNothing();
    console.log(`  user_roles: ${userRoles.length}`);
  }

  if (orders.length > 0) {
    await remoteDb.insert(schema.orders).values(orders).onConflictDoNothing();
    console.log(`  orders: ${orders.length}`);
  }

  if (orderItems.length > 0) {
    await remoteDb.insert(schema.orderItems).values(orderItems).onConflictDoNothing();
    console.log(`  order_items: ${orderItems.length}`);
  }

  if (coloringJobs.length > 0) {
    await remoteDb.insert(schema.coloringJobs).values(coloringJobs).onConflictDoNothing();
    console.log(`  coloring_jobs: ${coloringJobs.length}`);
  }

  if (usageTracking.length > 0) {
    await remoteDb.insert(schema.usageTracking).values(usageTracking).onConflictDoNothing();
    console.log(`  usage_tracking: ${usageTracking.length}`);
  }

  console.log("Sync complete.");

  await localClient.close();
  await remoteClient.close();
}

sync().catch((error) => {
  console.error("Sync failed:", error);
  process.exit(1);
});
