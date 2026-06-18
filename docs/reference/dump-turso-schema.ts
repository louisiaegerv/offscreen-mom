/**
 * Dump Turso DB schema to docs/turso-schema.md for reference.
 *
 * Usage:
 *   npx tsx scripts/dump-turso-schema.ts
 *   npx tsx scripts/dump-turso-schema.ts --out ./docs/turso-schema.md
 */

import { createClient } from '@libsql/client/web'
import fs from 'fs'
import path from 'path'

// Load env vars from .env files
const envLocalPath = path.join(process.cwd(), '.env.local')
const envDevPath = path.join(process.cwd(), '.env.development.local')

function loadEnvFile(filePath: string) {
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf-8')
    const lines = content.split('\n')
    for (const line of lines) {
      const match = line.match(/^([^=]+)=(.*)$/)
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, '')
      }
    }
  }
}

loadEnvFile(envLocalPath)
loadEnvFile(envDevPath)

const TURSO_URL = process.env.TURSO_DATABASE_URL
const TURSO_TOKEN = process.env.TURSO_AUTH_TOKEN

if (!TURSO_URL || !TURSO_TOKEN) {
  console.error('Error: TURSO_DATABASE_URL and TURSO_AUTH_TOKEN must be set')
  process.exit(1)
}

const outFlag = process.argv.find((arg) => arg.startsWith('--out='))
const outPath = outFlag ? outFlag.split('=')[1] : path.join(process.cwd(), 'docs', 'turso-schema.md')

async function main() {
  const client = createClient({
    url: TURSO_URL!,
    authToken: TURSO_TOKEN!,
  })

  // Get all tables
  const tablesResult = await client.execute({
    sql: `SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE 'cards_fts%' AND name NOT LIKE '%_fts_%' ORDER BY name`,
    args: [],
  })

  // Get all indexes
  const indexesResult = await client.execute({
    sql: `SELECT name, sql FROM sqlite_master WHERE type='index' AND sql IS NOT NULL ORDER BY name`,
    args: [],
  })

  const lines: string[] = []
  lines.push('# Turso Database Schema')
  lines.push('')
  lines.push(`> Auto-generated from: ${TURSO_URL}`)
  lines.push(`> Generated at: ${new Date().toISOString()}`)
  lines.push('')
  lines.push('Run `npx tsx scripts/dump-turso-schema.ts` to regenerate this file.')
  lines.push('')
  lines.push('---')
  lines.push('')

  for (const row of tablesResult.rows) {
    const tableName = String(row.name)
    const sql = String(row.sql || '')

    lines.push(`## ${tableName}`)
    lines.push('')

    // Get column info
    // const colResult = await client.execute({
    //   sql: `PRAGMA table_info(${tableName})`,
    //   args: [],
    // })

    // lines.push('| Column | Type | Not Null | Default | PK |')
    // lines.push('|--------|------|----------|---------|----|')
    // for (const col of colResult.rows) {
    //   const name = String(col.name)
    //   const type = String(col.type || '')
    //   const notnull = col.notnull ? 'YES' : ''
    //   const dflt = col.dflt_value ? String(col.dflt_value).replace(/^["']|["']$/g, '') : ''
    //   const pk = col.pk ? 'YES' : ''
    //   lines.push(`| ${name} | ${type} | ${notnull} | ${dflt} | ${pk} |`)
    // }
    // lines.push('')

    // Show CREATE TABLE
    lines.push('```sql')
    lines.push(sql)
    lines.push('```')
    lines.push('')
  }

  // Indexes section
  lines.push('## Indexes')
  lines.push('')
  for (const row of indexesResult.rows) {
    const name = String(row.name)
    const sql = String(row.sql || '')
    lines.push(`### ${name}`)
    lines.push('```sql')
    lines.push(sql)
    lines.push('```')
    lines.push('')
  }

  // Ensure docs directory exists
  const dir = path.dirname(outPath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }

  fs.writeFileSync(outPath, lines.join('\n'))
  console.log(`Schema written to: ${outPath}`)

  await client.close()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
