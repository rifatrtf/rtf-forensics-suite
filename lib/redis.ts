import { createClient } from "redis"

let redisClient: ReturnType<typeof createClient> | null = null

export async function getRedisClient() {
  if (!redisClient) {
    // Use Upstash Redis URL per MODULE 2
    const redisUrl = process.env.KV_URL || process.env.REDIS_URL

    if (!redisUrl) {
      console.error("[RTF] Redis configuration error: KV_URL not found")
      throw new Error("Redis URL not configured - Session storage unavailable")
    }

    redisClient = createClient({
      url: redisUrl,
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            console.error("[RTF] Redis reconnection limit reached")
            return new Error("Redis reconnection limit reached")
          }
          return Math.min(retries * 100, 3000)
        },
      },
    })

    redisClient.on("error", (err) => {
      console.error("[RTF] Redis Error:", err)
    })

    redisClient.on("connect", () => {
      console.log("[RTF] Redis session store connected (Upstash)")
    })

    redisClient.on("reconnecting", () => {
      console.log("[RTF] Redis session store reconnecting")
    })

    await redisClient.connect()
  }

  return redisClient
}

export async function testRedisConnection() {
  try {
    const client = await getRedisClient()
    await client.ping()
    console.log("[RTF] Redis session storage connection successful")
    return true
  } catch (error) {
    console.error("[RTF] Redis session storage connection failed:", error)
    return false
  }
}

export const redis = {
  async get(key: string) {
    try {
      const client = await getRedisClient()
      return await client.get(key)
    } catch (error) {
      console.error("[RTF] Redis GET error:", error)
      return null
    }
  },

  async set(key: string, value: string, expirySeconds?: number) {
    try {
      const client = await getRedisClient()
      if (expirySeconds) {
        await client.setEx(key, expirySeconds, value)
      } else {
        await client.set(key, value)
      }
      return true
    } catch (error) {
      console.error("[RTF] Redis SET error:", error)
      return false
    }
  },

  async del(key: string) {
    try {
      const client = await getRedisClient()
      await client.del(key)
      return true
    } catch (error) {
      console.error("[RTF] Redis DEL error:", error)
      return false
    }
  },
}
