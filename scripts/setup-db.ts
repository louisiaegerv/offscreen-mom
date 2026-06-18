import { createClient } from "@libsql/client/web";
import fs from "fs";
import path from "path";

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
  console.error("");
  console.error("Make sure your .env.local contains:");
  console.error("  TURSO_DATABASE_URL=libsql://your-db.turso.io");
  console.error("  TURSO_AUTH_TOKEN=your-token");
  process.exit(1);
}

const client = createClient({
  url: TURSO_URL,
  authToken: TURSO_TOKEN,
});

async function getAppliedMigrations(): Promise<string[]> {
  try {
    const result = await client.execute({
      sql: "SELECT hash FROM __drizzle_migrations",
      args: [],
    });
    return result.rows.map((row) => String(row.hash));
  } catch (error: any) {
    if (error.message?.includes("no such table")) {
      return [];
    }
    throw error;
  }
}

async function runMigration(fileName: string, sql: string) {
  const statements = sql
    .split("--> statement-breakpoint")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  for (const statement of statements) {
    const cleaned = statement.replace(/\s+/g, " ").trim();
    if (!cleaned) continue;
    await client.execute({ sql: cleaned, args: [] });
  }

  await client.execute({
    sql: "INSERT INTO __drizzle_migrations (hash, created_at) VALUES (?, ?)",
    args: [fileName, Date.now()],
  });

  console.log(`Applied migration: ${fileName}`);
}

async function setup() {
  console.log("Connecting to", TURSO_URL);

  await client.execute({
    sql: `
      CREATE TABLE IF NOT EXISTS "__drizzle_migrations" (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        hash TEXT NOT NULL,
        created_at INTEGER
      )
    `,
    args: [],
  });

  const applied = await getAppliedMigrations();
  const migrationsDir = path.join(process.cwd(), "drizzle");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    if (applied.includes(file)) {
      console.log(`Skipping already applied migration: ${file}`);
      continue;
    }

    const sql = fs.readFileSync(path.join(migrationsDir, file), "utf-8");
    await runMigration(file, sql);
  }

  console.log("Database setup complete.");
  await client.close();
}

setup().catch((error) => {
  console.error("Failed to set up database:", error);
  process.exit(1);
});
