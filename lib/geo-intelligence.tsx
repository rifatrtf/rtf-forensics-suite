export interface CellTowerRequest {
  mcc: number
  mnc: number
  lac: number
  cellid: number
  radio?: string
}

export interface CellTowerResponse {
  status: string
  lat?: number
  lon?: number
  accuracy?: number
  address?: string
  balance?: number
  error?: string
}

export interface CellTowerParams {
  lac: number
  cellId: number
  network: string
  networkType?: string
}

export interface NetworkInfo {
  name: string
  code: string
  mcc: number
  mnc: number
}

export interface LocationResult {
  lat: number
  lon: number
  accuracy: number
  address: string
  network: string
  networkCode: string
  networkType: string
  timestamp: string
  source: string
}

export class CellTowerGeoLocator {
  private networks: NetworkInfo[] = [
    { name: "Grameenphone", code: "470-01", mcc: 470, mnc: 1 },
    { name: "Robi", code: "470-02", mcc: 470, mnc: 2 },
    { name: "Banglalink", code: "470-03", mcc: 470, mnc: 3 },
    { name: "Teletalk", code: "470-04", mcc: 470, mnc: 4 },
    { name: "Airtel", code: "470-07", mcc: 470, mnc: 7 },
  ]

  private networkTypes = [
    { label: "2G (GSM)", value: "gsm" },
    { label: "3G (UMTS)", value: "umts" },
    { label: "4G (LTE)", value: "lte" },
  ]

  getAvailableNetworks(): NetworkInfo[] {
    return this.networks
  }

  getNetworkTypes() {
    return this.networkTypes
  }

  getNetworkInfo(code: string): NetworkInfo | undefined {
    return this.networks.find((n) => n.code === code)
  }

  async lookupLocation(params: CellTowerParams): Promise<LocationResult> {
    const networkInfo = this.getNetworkInfo(params.network)
    if (!networkInfo) {
      throw new Error(`Unknown network: ${params.network}`)
    }

    const request: CellTowerRequest = {
      mcc: networkInfo.mcc,
      mnc: networkInfo.mnc,
      lac: params.lac,
      cellid: params.cellId,
      radio: params.networkType || "lte",
    }

    const response = await lookupCellTower(request)

    if (response.status === "ok" && response.lat && response.lon) {
      return {
        lat: response.lat,
        lon: response.lon,
        accuracy: response.accuracy || 500,
        address: response.address || "Unknown",
        network: networkInfo.name,
        networkCode: params.network,
        networkType:
          params.networkType === "lte" ? "4G (LTE)" : params.networkType === "umts" ? "3G (UMTS)" : "2G (GSM)",
        timestamp: new Date().toISOString(),
        source: response.error ? "demo" : "unwiredlabs",
      }
    }

    throw new Error(response.error || "Failed to retrieve location")
  }

  static formatCoordinates(lat: number, lon: number): string {
    return `${lat.toFixed(6)}, ${lon.toFixed(6)}`
  }

  static calculateCentroid(coordinates: { lat: number; lon: number }[]): { lat: number; lon: number } {
    if (coordinates.length === 0) {
      return { lat: 0, lon: 0 }
    }

    const sum = coordinates.reduce(
      (acc, coord) => ({
        lat: acc.lat + coord.lat,
        lon: acc.lon + coord.lon,
      }),
      { lat: 0, lon: 0 },
    )

    return {
      lat: sum.lat / coordinates.length,
      lon: sum.lon / coordinates.length,
    }
  }

  static calculateDistance(coord1: { lat: number; lon: number }, coord2: { lat: number; lon: number }): number {
    const R = 6371e3 // Earth's radius in meters
    const φ1 = (coord1.lat * Math.PI) / 180
    const φ2 = (coord2.lat * Math.PI) / 180
    const Δφ = ((coord2.lat - coord1.lat) * Math.PI) / 180
    const Δλ = ((coord2.lon - coord1.lon) * Math.PI) / 180

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    return R * c // Distance in meters
  }

  static exportToKML(locations: LocationResult[], caseName: string): string {
    const placemarks = locations
      .map(
        (loc, idx) => `
    <Placemark>
      <name>Location ${idx + 1}</name>
      <description>
        Network: ${loc.network} (${loc.networkCode})
        Network Type: ${loc.networkType}
        Accuracy: ${loc.accuracy}m
        Address: ${loc.address}
        Timestamp: ${loc.timestamp}
        Source: ${loc.source}
      </description>
      <Point>
        <coordinates>${loc.lon},${loc.lat},0</coordinates>
      </Point>
    </Placemark>`,
      )
      .join("")

    return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${caseName} - Geo Intelligence</name>
    <description>Cell Tower Geolocation Data</description>
    ${placemarks}
  </Document>
</kml>`
  }
}

// Singleton instance
export const geoLocator = new CellTowerGeoLocator()

// Keep existing API functions
const DEMO_MODE = !process.env.UNWIREDLABS_API_KEY && !process.env.UNWIREDLABS_TOKEN

export async function lookupCellTower(request: CellTowerRequest): Promise<CellTowerResponse> {
  const apiKey = process.env.UNWIREDLABS_API_KEY || process.env.UNWIREDLABS_TOKEN

  if (DEMO_MODE) {
    console.warn("[RTF] UnwiredLabs API key not configured - using demo mode")
    return generateDemoResponse(request)
  }

  try {
    const response = await fetch("https://us1.unwiredlabs.com/v2/process.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: apiKey,
        radio: request.radio || "gsm",
        mcc: request.mcc,
        mnc: request.mnc,
        cells: [
          {
            lac: request.lac,
            cid: request.cellid,
          },
        ],
        address: 1,
      }),
    })

    if (!response.ok) {
      throw new Error(`UnwiredLabs API error: ${response.status}`)
    }

    const data = await response.json()

    console.log("[RTF] UnwiredLabs API called successfully", {
      mcc: request.mcc,
      mnc: request.mnc,
      status: data.status,
    })

    return {
      status: data.status,
      lat: data.lat,
      lon: data.lon,
      accuracy: data.accuracy,
      address: data.address,
      balance: data.balance,
    }
  } catch (error) {
    console.error("[RTF] UnwiredLabs API error:", error)
    return generateDemoResponse(request)
  }
}

function generateDemoResponse(request: CellTowerRequest): CellTowerResponse {
  const baseLat = 23.8103
  const baseLon = 90.4125

  return {
    status: "ok",
    lat: baseLat + (Math.random() - 0.5) * 0.1,
    lon: baseLon + (Math.random() - 0.5) * 0.1,
    accuracy: 100 + Math.random() * 400,
    address: "Demo Mode - Configure UNWIREDLABS_API_KEY for real data",
    balance: 0,
  }
}
