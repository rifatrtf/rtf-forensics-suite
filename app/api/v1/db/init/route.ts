import { NextResponse } from "next/server"
import { initializeDatabase } from "@/lib/db-init"

export async function POST() {
  try {
    const result = await initializeDatabase()

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: result.message,
        results: result.results,
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          message: result.message,
          results: result.results,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Database initialization error:", error)
    return NextResponse.json(
      {
        error: "Failed to initialize database",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Database initialization endpoint",
    usage: "Send a POST request to this endpoint to initialize the database with SQL scripts from /scripts directory",
  })
}
