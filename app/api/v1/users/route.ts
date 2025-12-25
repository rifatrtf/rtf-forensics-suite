import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { hashPassword } from "@/lib/auth"
import { requireRole } from "@/lib/rbac"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

// Get all users (Admin only)
export async function GET(request: NextRequest) {
  const authCheck = await requireRole(["admin"])
  if (authCheck instanceof NextResponse) return authCheck

  try {
    const result = await query(
      `SELECT id, username, email, role, is_active, created_at, updated_at 
       FROM users ORDER BY created_at DESC`,
    )

    await logAudit("users_list", "Retrieved user list", getClientIp(request))

    return NextResponse.json({ users: result.rows })
  } catch (error) {
    console.error("[v0] Get users error:", error)
    return NextResponse.json({ error: "Failed to retrieve users" }, { status: 500 })
  }
}

// Create new user (Admin only)
export async function POST(request: NextRequest) {
  const authCheck = await requireRole(["admin"])
  if (authCheck instanceof NextResponse) return authCheck

  try {
    const { username, email, password, role } = await request.json()

    if (!username || !email || !password || !role) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Insert user
    const result = await query(
      `INSERT INTO users (username, email, password_hash, role, is_active)
       VALUES ($1, $2, $3, $4, true)
       RETURNING id, username, email, role, is_active, created_at`,
      [username, email, passwordHash, role],
    )

    await logAudit("user_created", `Created user: ${username}`, getClientIp(request))

    return NextResponse.json({ user: result.rows[0] as any }, { status: 201 })
  } catch (error) {
    console.error("[v0] Create user error:", error)
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 })
  }
}
