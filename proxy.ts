import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSession } from "@/lib/session"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes - no authentication required
  const publicRoutes = ["/", "/login", "/terms", "/api/v1/auth/login", "/api/public"]

  const isPublicRoute =
    publicRoutes.some((route) => pathname === route || pathname.startsWith(route)) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/logo.png") ||
    pathname.startsWith("/favicon")

  if (isPublicRoute) {
    return NextResponse.next()
  }

  // Protected routes - require authentication
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/api/v1")) {
    const session = await getSession()

    if (!session) {
      // Redirect to login if no session
      if (pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/login", request.url))
      }
      // API routes return 401
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Add session info to request headers for API routes
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set("x-user-id", session.userId)
    requestHeaders.set("x-user-role", session.role)

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
