import { NextResponse } from "next/server"
import { getSession, refreshSession } from "@/lib/session"

export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: "No active session" }, { status: 401 })
    }

    // Refresh session expiry
    await refreshSession()

    return NextResponse.json({
      authenticated: true,
      user: {
        userId: session.userId,
        username: session.username,
        role: session.role,
      },
    })
  } catch (error) {
    console.error("[v0] Session check error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
