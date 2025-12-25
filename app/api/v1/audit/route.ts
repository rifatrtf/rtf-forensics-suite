import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { requireRole } from "@/lib/rbac"

// Get audit logs (Admin only)
export async function GET(request: NextRequest) {
  const authCheck = await requireRole(["admin"])
  if (authCheck instanceof NextResponse) return authCheck

  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("user_id")
    const action = searchParams.get("action")
    const limit = Number.parseInt(searchParams.get("limit") || "100")

    let queryText = "SELECT * FROM audit_logs WHERE 1=1"
    const params: any[] = []
    let paramCount = 1

    if (userId) {
      queryText += ` AND user_id = $${paramCount++}`
      params.push(userId)
    }

    if (action) {
      queryText += ` AND action = $${paramCount++}`
      params.push(action)
    }

    queryText += ` ORDER BY timestamp DESC LIMIT $${paramCount}`
    params.push(limit)

    const result = await query(queryText, params)

    return NextResponse.json({ logs: result.rows })
  } catch (error) {
    console.error("[v0] Get audit logs error:", error)
    return NextResponse.json({ error: "Failed to retrieve audit logs" }, { status: 500 })
  }
}
