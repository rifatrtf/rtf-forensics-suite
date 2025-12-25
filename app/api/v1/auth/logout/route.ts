import { type NextRequest, NextResponse } from "next/server"
import { destroySession, getSession } from "@/lib/session"
import { logAudit } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()

    if (session) {
      await logAudit("logout", `User ${session.username} logged out`, getClientIp(request))
    }

    await destroySession()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Logout error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
