import { type NextRequest, NextResponse } from "next/server"
import { geoLocator, type CellTowerParams } from "@/lib/geo-intelligence"

export async function POST(request: NextRequest) {
  try {
    const body: CellTowerParams = await request.json()
    const { lac, cellId, network, networkType = "lte" } = body

    // Validate inputs
    if (!lac || !cellId || !network) {
      return NextResponse.json(
        { success: false, error: "Missing required parameters: lac, cellId, network" },
        { status: 400 },
      )
    }

    // Get network info
    const networkInfo = geoLocator.getNetworkInfo(network)
    if (!networkInfo) {
      return NextResponse.json({ success: false, error: `Unknown network: ${network}` }, { status: 400 })
    }

    // Check if we have UnwiredLabs API token
    const apiToken = process.env.UNWIREDLABS_TOKEN
    if (!apiToken) {
      // Return mock data for demo purposes
      return NextResponse.json({
        success: true,
        data: {
          lat: 23.8103 + Math.random() * 0.1,
          lon: 90.4125 + Math.random() * 0.1,
          accuracy: Math.floor(Math.random() * 500) + 100,
          address: "Dhaka, Bangladesh",
          network: networkInfo.name,
          networkCode: network,
          networkType: networkType === "lte" ? "4G (LTE)" : networkType === "umts" ? "3G (UMTS)" : "2G (GSM)",
          timestamp: new Date().toISOString(),
          source: "demo",
        },
        mapData: {
          center: [23.8103, 90.4125],
          zoom: 13,
          marker: {
            position: [23.8103, 90.4125],
            title: `Cell Tower ${cellId}`,
            accuracyRadius: 500,
          },
        },
      })
    }

    // Make request to UnwiredLabs API
    const requestData = {
      token: apiToken,
      radio: networkType,
      mcc: networkInfo.mcc,
      mnc: networkInfo.mnc,
      address: 1,
      cells: [
        {
          lac: Number.parseInt(String(lac)),
          cid: Number.parseInt(String(cellId)),
        },
      ],
    }

    const response = await fetch("https://us1.unwiredlabs.com/v2/process.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    })

    const data = await response.json()

    if (data.status === "ok") {
      const result = {
        success: true,
        data: {
          lat: data.lat,
          lon: data.lon,
          accuracy: data.accuracy,
          address: data.address || "Unknown",
          network: networkInfo.name,
          networkCode: network,
          networkType: networkType === "lte" ? "4G (LTE)" : networkType === "umts" ? "3G (UMTS)" : "2G (GSM)",
          timestamp: new Date().toISOString(),
          source: "unwiredlabs",
        },
        mapData: {
          center: [data.lat, data.lon],
          zoom: 15,
          marker: {
            position: [data.lat, data.lon],
            title: `Cell Tower ${cellId}`,
            accuracyRadius: data.accuracy,
          },
        },
      }

      return NextResponse.json(result)
    } else {
      return NextResponse.json(
        { success: false, error: data.message || "Failed to retrieve location" },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Geo lookup error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
