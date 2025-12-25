import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { requireAuth } from "@/lib/rbac"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

// Get all cases
export async function GET(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    let queryText = `
      SELECT c.*, u.username as assigned_to_name, cu.username as created_by_name
      FROM cases c
      LEFT JOIN users u ON c.assigned_to = u.id
      LEFT JOIN users cu ON c.created_by = cu.id
    `

    const params: any[] = []
    if (status) {
      queryText += " WHERE c.status = $1"
      params.push(status)
    }

    queryText += " ORDER BY c.created_at DESC"

    const result = await query(queryText, params)

    await logAudit("cases_list", "Retrieved cases list", getClientIp(request))

    return NextResponse.json({ cases: result.rows })
  } catch (error) {
    console.error("[v0] Get cases error:", error)
    return NextResponse.json({ error: "Failed to retrieve cases" }, { status: 500 })
  }
}

// Create new case
export async function POST(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { case_number, title, description, assigned_to } = await request.json()

    if (!case_number || !title) {
      return NextResponse.json({ error: "Case number and title are required" }, { status: 400 })
    }

    const result = await query(
      `INSERT INTO cases (case_number, title, description, assigned_to, created_by, status)
       VALUES ($1, $2, $3, $4, $5, 'open')
       RETURNING *`,
      [case_number, title, description, assigned_to, session.userId],
    )

    await logAudit("case_created", `Created case: ${case_number}`, getClientIp(request))

    return NextResponse.json({ case: result.rows[0] as any }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create case error:", error)
    return NextResponse.json({ error: "Failed to create case" }, { status: 500 })
  }
}
