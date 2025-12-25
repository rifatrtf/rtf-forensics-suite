import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import { hashPassword } from "@/lib/auth"
import { requireRole } from "@/lib/rbac"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

// Update user (Admin only)
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authCheck = await requireRole(["admin"])
  if (authCheck instanceof NextResponse) return authCheck

  try {
    const { id } = await params
    const body = await request.json()
    const { email, role, is_active, password } = body

    const updates: string[] = []
    const values: any[] = []
    let paramCount = 1

    if (email !== undefined) {
      updates.push(`email = $${paramCount++}`)
      values.push(email)
    }

    if (role !== undefined) {
      updates.push(`role = $${paramCount++}`)
      values.push(role)
    }

    if (is_active !== undefined) {
      updates.push(`is_active = $${paramCount++}`)
      values.push(is_active)
    }

    if (password !== undefined) {
      const passwordHash = await hashPassword(password)
      updates.push(`password_hash = $${paramCount++}`)
      values.push(passwordHash)
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }

    updates.push(`updated_at = NOW()`)
    values.push(id)

    const result = await query(
      `UPDATE users SET ${updates.join(", ")} 
       WHERE id = $${paramCount}
       RETURNING id, username, email, role, is_active, updated_at`,
      values,
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    await logAudit("user_updated", `Updated user ID: ${id}`, getClientIp(request))

    return NextResponse.json({ user: result.rows[0] as any })
  } catch (error) {
    console.error("[v0] Update user error:", error)
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 })
  }
}

// Delete user (Admin only)
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authCheck = await requireRole(["admin"])
  if (authCheck instanceof NextResponse) return authCheck

  try {
    const { id } = await params

    const result = await query("DELETE FROM users WHERE id = $1 RETURNING username", [id])

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    await logAudit("user_deleted", `Deleted user ID: ${id}`, getClientIp(request))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Delete user error:", error)
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
}
