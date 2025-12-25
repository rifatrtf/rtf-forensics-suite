import { getSession } from "./session"
import { NextResponse } from "next/server"

export async function requireAuth() {
  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: "Unauthorized - No active session" }, { status: 401 })
  }

  return session
}

export async function requireRole(allowedRoles: string[]) {
  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: "Unauthorized - No active session" }, { status: 401 })
  }

  if (!allowedRoles.includes(session.role)) {
    return NextResponse.json({ error: "Forbidden - Insufficient permissions" }, { status: 403 })
  }

  return session
}
