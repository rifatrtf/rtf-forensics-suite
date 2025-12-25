import type { NextRequest } from "next/server"

/**
 * Extract IP address from Next.js request
 * Checks various headers in order of preference
 */
export function getClientIp(request: NextRequest): string {
  // Check Vercel-specific header first
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim()
  }

  // Check other common headers
  const realIp = request.headers.get("x-real-ip")
  if (realIp) {
    return realIp
  }

  // Fallback to unknown
  return "unknown"
}

/**
 * Get user agent from request
 */
export function getUserAgent(request: NextRequest): string {
  return request.headers.get("user-agent") || "unknown"
}
