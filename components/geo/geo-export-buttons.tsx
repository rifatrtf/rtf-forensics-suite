"use client"

import { Button } from "@/components/ui/button"
import { Download, Printer, Trash2 } from "lucide-react"
import * as XLSX from "xlsx"
import type { LocationResult } from "@/lib/geo-intelligence"
import { CellTowerGeoLocator } from "@/lib/geo-intelligence"

interface GeoExportButtonsProps {
  locations: LocationResult[]
  onClear: () => void
}

export function GeoExportButtons({ locations, onClear }: GeoExportButtonsProps) {
  const exportToExcel = () => {
    const data = locations.map((loc, idx) => ({
      No: idx + 1,
      Network: loc.network,
      "Network Code": loc.networkCode,
      "Network Type": loc.networkType,
      Latitude: loc.lat,
      Longitude: loc.lon,
      Coordinates: CellTowerGeoLocator.formatCoordinates(loc.lat, loc.lon),
      "Accuracy (m)": loc.accuracy,
      Address: loc.address || "N/A",
      Timestamp: loc.timestamp,
      Source: loc.source,
    }))

    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Geo Intelligence")
    XLSX.writeFile(wb, `geo_intelligence_${new Date().toISOString().split("T")[0]}.xlsx`)
  }

  const exportToKML = () => {
    const kml = CellTowerGeoLocator.exportToKML(locations, "RTF_CASE")
    const blob = new Blob([kml], { type: "application/vnd.google-earth.kml+xml" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `geo_intelligence_${new Date().toISOString().split("T")[0]}.kml`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" onClick={exportToExcel}>
        <Download className="mr-2 h-4 w-4" />
        Excel
      </Button>
      <Button size="sm" variant="outline" onClick={exportToKML}>
        <Download className="mr-2 h-4 w-4" />
        KML
      </Button>
      <Button size="sm" variant="outline" onClick={handlePrint}>
        <Printer className="mr-2 h-4 w-4" />
        Print
      </Button>
      <Button size="sm" variant="destructive" onClick={onClear}>
        <Trash2 className="mr-2 h-4 w-4" />
        Clear
      </Button>
    </div>
  )
}
