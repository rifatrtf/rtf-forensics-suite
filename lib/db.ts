import { neon, type NeonQueryFunction } from "@neondatabase/serverless"

let sql: NeonQueryFunction<boolean, boolean> | null = null

export function getDb() {
  if (!sql) {
    const connectionString =
      process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_URL_NON_POOLING

    if (!connectionString) {
      console.error("[RTF] Database configuration error: No connection string found")
      throw new Error("DATABASE_URL or POSTGRES_URL environment variable is not set")
    }

    sql = neon(connectionString, {
      fullResults: true,
    })

    console.log("[RTF] Neon PostgreSQL database client initialized with SSL encryption")
  }

  return sql
}

export async function query(text: string, params?: any[]) {
  const sql = getDb()
  const start = Date.now()

  try {
    const res = await sql(text, params || [])
    const duration = Date.now() - start
    // @ts-ignore - Neon fullResults returns different structure
    const rows = Array.isArray(res.rows) ? res.rows : res
    console.log("[RTF] Query executed", { duration, rows: rows.length })
    return { rows: rows as any[], rowCount: rows.length }
  } catch (error) {
    console.error("[RTF] Database query error:", error)
    throw error
  }
}

export async function testConnection() {
  try {
    const sql = getDb()
    await sql`SELECT NOW() as current_time`
    console.log("[RTF] PostgreSQL connection successful - SSL encrypted")
    return true
  } catch (error) {
    console.error("[RTF] PostgreSQL connection failed:", error)
    return false
  }
}
