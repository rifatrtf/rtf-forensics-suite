import { NextResponse } from "next/server"
import { testConnection } from "@/lib/db"
import { testRedisConnection } from "@/lib/redis"

export async function GET() {
  const dbStatus = await testConnection()
  const redisStatus = await testRedisConnection()

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    services: {
      database: dbStatus ? "connected" : "disconnected",
      redis: redisStatus ? "connected" : "disconnected",
    },
  })
}
