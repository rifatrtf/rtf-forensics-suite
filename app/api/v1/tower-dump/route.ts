import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { requireAuth } from "@/lib/rbac"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

// Get tower dump records
export async function GET(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { searchParams } = new URL(request.url)
    const caseId = searchParams.get("case_id")
    const towerId = searchParams.get("tower_id")

    let queryText = "SELECT * FROM tower_dump_records WHERE 1=1"
    const params: any[] = []
    let paramCount = 1

    if (caseId) {
      queryText += ` AND case_id = $${paramCount++}`
      params.push(caseId)
    }

    if (towerId) {
      queryText += ` AND tower_id = $${paramCount++}`
      params.push(towerId)
    }

    queryText += " ORDER BY timestamp DESC LIMIT 100"

    const result = await query(queryText, params)

    await logAudit("tower_dump_access", `Accessed tower dump records`, getClientIp(request))

    return NextResponse.json({ records: result.rows })
  } catch (error) {
    console.error("[v0] Get tower dump records error:", error)
    return NextResponse.json({ error: "Failed to retrieve tower dump records" }, { status: 500 })
  }
}

// Create tower dump record
export async function POST(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { case_id, tower_id, phone_number, timestamp, latitude, longitude } = await request.json()

    if (!tower_id || !phone_number || !timestamp) {
      return NextResponse.json({ error: "Tower ID, phone number and timestamp are required" }, { status: 400 })
    }

    const result = await query(
      `INSERT INTO tower_dump_records (case_id, tower_id, phone_number, timestamp, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [case_id, tower_id, phone_number, timestamp, latitude, longitude],
    )

    await logAudit("tower_dump_created", `Created tower dump record for ${phone_number}`, getClientIp(request))

    return NextResponse.json({ record: result.rows[0] as any }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create tower dump record error:", error)
    return NextResponse.json({ error: "Failed to create tower dump record" }, { status: 500 })
  }
}
