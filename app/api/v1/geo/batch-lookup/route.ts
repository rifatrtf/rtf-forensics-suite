import { type NextRequest, NextResponse } from "next/server"
import type { CellTowerParams } from "@/lib/geo-intelligence"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { towers }: { towers: CellTowerParams[] } = body

    if (!Array.isArray(towers) || towers.length === 0) {
      return NextResponse.json({ success: false, error: "Invalid towers array" }, { status: 400 })
    }

    // Process each tower lookup
    const results = await Promise.all(
      towers.map(async (tower) => {
        try {
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/v1/geo/lookup`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(tower),
            },
          )
          return await response.json()
        } catch (error) {
          return {
            success: false,
            error: "Lookup failed",
            tower,
          }
        }
      }),
    )

    const successful = results.filter((r) => r.success)
    const failed = results.filter((r) => !r.success)

    return NextResponse.json({
      success: true,
      total: towers.length,
      successful: successful.length,
      failed: failed.length,
      results,
    })
  } catch (error) {
    console.error("Batch lookup error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
