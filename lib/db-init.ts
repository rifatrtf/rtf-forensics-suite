import { getDb } from "./db"
import fs from "fs"
import path from "path"

export async function initializeDatabase() {
  const sql = getDb()

  const scriptsDir = path.join(process.cwd(), "scripts")

  if (!fs.existsSync(scriptsDir)) {
    return { success: false, message: "Scripts directory not found" }
  }

  const sqlFiles = fs
    .readdirSync(scriptsDir)
    .filter((file) => file.endsWith(".sql"))
    .sort()

  const results = []

  for (const file of sqlFiles) {
    try {
      const sqlContent = fs.readFileSync(path.join(scriptsDir, file), "utf-8")
      await sql(sqlContent)
      results.push({ file, success: true })
    } catch (error) {
      console.error(`Error executing ${file}:`, error)
      results.push({ file, success: false, error: error instanceof Error ? error.message : "Unknown error" })
    }
  }

  const successful = results.filter((r) => r.success).length
  const failed = results.filter((r) => !r.success).length

  return {
    success: failed === 0,
    message: `Executed ${successful}/${sqlFiles.length} scripts successfully`,
    results,
  }
}
