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
  process.exit(1);
}

const client = createClient({
  url: TURSO_URL,
  authToken: TURSO_TOKEN,
});

async function main() {
  const result = await client.execute({
    sql: "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '__drizzle_%' ORDER BY name",
    args: [],
  });

  console.log("Tables in Turso DB:");
  for (const row of result.rows) {
    const tableName = String(row.name);
    const countResult = await client.execute({
      sql: `SELECT COUNT(*) as count FROM "${tableName}"`,
      args: [],
    });
    console.log(`  ${tableName}: ${countResult.rows[0]?.count ?? 0}`);
  }

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
