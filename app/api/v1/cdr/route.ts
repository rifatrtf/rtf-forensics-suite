import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { requireAuth } from "@/lib/rbac"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

// Get CDR records
export async function GET(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { searchParams } = new URL(request.url)
    const caseId = searchParams.get("case_id")
    const phoneNumber = searchParams.get("phone_number")

    let queryText = "SELECT * FROM cdr_records WHERE 1=1"
    const params: any[] = []
    let paramCount = 1

    if (caseId) {
      queryText += ` AND case_id = $${paramCount++}`
      params.push(caseId)
    }

    if (phoneNumber) {
      queryText += ` AND phone_number = $${paramCount++}`
      params.push(phoneNumber)
    }

    queryText += " ORDER BY timestamp DESC LIMIT 100"

    const result = await query(queryText, params)

    await logAudit("cdr_access", `Accessed CDR records`, getClientIp(request))

    return NextResponse.json({ records: result.rows })
  } catch (error) {
    console.error("[v0] Get CDR records error:", error)
    return NextResponse.json({ error: "Failed to retrieve CDR records" }, { status: 500 })
  }
}

// Create CDR record
export async function POST(request: NextRequest) {
  const session = await requireAuth()
  if (session instanceof NextResponse) return session

  try {
    const { case_id, phone_number, call_type, duration, timestamp, imei, imsi, cell_id } = await request.json()

    if (!phone_number || !timestamp) {
      return NextResponse.json({ error: "Phone number and timestamp are required" }, { status: 400 })
    }

    const result = await query(
      `INSERT INTO cdr_records (case_id, phone_number, call_type, duration, timestamp, imei, imsi, cell_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [case_id, phone_number, call_type, duration, timestamp, imei, imsi, cell_id],
    )

    await logAudit("cdr_created", `Created CDR record for ${phone_number}`, getClientIp(request))

    return NextResponse.json({ record: result.rows[0] as any }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create CDR record error:", error)
    return NextResponse.json({ error: "Failed to create CDR record" }, { status: 500 })
  }
}
