import { type NextRequest, NextResponse } from "next/server"
import { getUserByUsername, verifyPassword, getUserByPoliceStation } from "@/lib/auth"
import { createSession } from "@/lib/session"
import { logAudit, logLoginHistory } from "@/lib/audit"
import { getClientIp } from "@/lib/request-utils"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const ipAddress = getClientIp(request)
    const userAgent = request.headers.get("user-agent") || "unknown"

    const isAdminLogin = body.username && !body.division && !body.policeStation
    const isUserLogin = body.division && body.policeStation

    if (!isAdminLogin && !isUserLogin) {
      return NextResponse.json({ error: "Invalid login request format" }, { status: 400 })
    }

    const password = body.password

    if (!password) {
      return NextResponse.json({ error: "Password is required" }, { status: 400 })
    }

    let user: any = null
    let resolvedRole: "ADMIN" | "USER" = "USER"

    if (isAdminLogin) {
      const username = body.username.trim()

      user = await getUserByUsername(username)

      if (!user) {
        await logLoginHistory(0, ipAddress, userAgent, "failed", undefined, "Admin user not found")
        return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
      }

      if (user.role !== "admin") {
        await logLoginHistory(user.id, ipAddress, userAgent, "failed", undefined, "Role mismatch - not admin")
        return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
      }

      resolvedRole = "ADMIN"
    } else if (isUserLogin) {
      const division = body.division.trim()
      const policeStation = body.policeStation.trim()

      user = await getUserByPoliceStation(division, policeStation)

      if (!user) {
        await logLoginHistory(0, ipAddress, userAgent, "failed", undefined, "Police station user not found or invalid")
        return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
      }

      if (user.role !== "user") {
        await logLoginHistory(user.id, ipAddress, userAgent, "failed", undefined, "Role mismatch - not user")
        return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
      }

      resolvedRole = "USER"
    }

    const isValid = await verifyPassword(password, user.password_hash)

    if (!isValid) {
      await logLoginHistory(user.id, ipAddress, userAgent, "failed", undefined, "Invalid password")
      return NextResponse.json({ error: "Authentication failed" }, { status: 401 })
    }

    const sessionId = await createSession(user.id.toString(), user.username, resolvedRole)

    await logLoginHistory(user.id, ipAddress, userAgent, "success", sessionId)
    await logAudit("login_success", `${resolvedRole} login successful`, ipAddress, "user", user.id)

    return NextResponse.json({
      success: true,
      role: resolvedRole,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "An internal error occurred" }, { status: 500 })
  }
}
