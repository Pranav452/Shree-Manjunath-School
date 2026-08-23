import { neon } from "@neondatabase/serverless"

// Lazily create the client so this module can be imported without
// throwing when DATABASE_URL isn't set (e.g. during `next build`).
export function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set")
  }
  return neon(process.env.DATABASE_URL)
}
