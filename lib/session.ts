import { cookies } from "next/headers"
import { Redis } from "@upstash/redis"
import { randomUUID } from "crypto"

export type SessionUser = {
  userId: string
  username: string
  role: "ADMIN" | "USER"
}

const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
})

const SESSION_COOKIE = "rtf_session"
const SESSION_TTL = 60 * 60 * 24 // 24 hours

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value

  if (!sessionId) return null

  const session = await redis.get<SessionUser>(`session:${sessionId}`)
  if (!session) return null

  return session
}

export async function createSession(userId: string, username: string, role: "ADMIN" | "USER"): Promise<string> {
  const sessionId = randomUUID()

  await redis.set(
    `session:${sessionId}`,
    { userId, username, role },
    {
      ex: SESSION_TTL,
    },
  )

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // Changed from "strict" to "lax" for better redirect compatibility
    maxAge: SESSION_TTL,
    path: "/",
  })

  return sessionId
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value

  if (sessionId) {
    await redis.del(`session:${sessionId}`)
  }

  cookieStore.delete(SESSION_COOKIE)
}

export async function refreshSession(): Promise<void> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value

  if (!sessionId) return

  const session = await redis.get<SessionUser>(`session:${sessionId}`)
  if (session) {
    // Extend the session TTL
    await redis.set(`session:${sessionId}`, session, {
      ex: SESSION_TTL,
    })
  }
}
