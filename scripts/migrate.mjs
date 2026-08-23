// One-off migration: creates the tables the site needs in Neon.
// Run with: node scripts/migrate.mjs
import { neon } from "@neondatabase/serverless"
import { readFileSync } from "node:fs"

// Load .env.local manually (no dotenv dependency in this project).
try {
  const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8")
  for (const line of env.split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/)
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "")
    }
  }
} catch {
  // .env.local may not exist in some environments (e.g. CI) — rely on real env vars instead.
}

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set")
  process.exit(1)
}

const sql = neon(process.env.DATABASE_URL)

async function main() {
  await sql`
    CREATE TABLE IF NOT EXISTS contact_submissions (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS admission_registrations (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      dob DATE NOT NULL,
      gender TEXT NOT NULL,
      category TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT,
      address TEXT NOT NULL,
      district TEXT NOT NULL,
      state TEXT NOT NULL,
      ssc_marks TEXT NOT NULL,
      hsc_stream TEXT NOT NULL,
      hsc_marks TEXT NOT NULL,
      passed_english TEXT NOT NULL,
      parent_name TEXT NOT NULL,
      parent_contact TEXT NOT NULL,
      documents TEXT[] NOT NULL DEFAULT '{}',
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `

  console.log("Migration complete: contact_submissions, admission_registrations")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
