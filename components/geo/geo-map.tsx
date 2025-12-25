"use client"

import { useEffect, useState } from "react"
import type { LocationResult } from "@/lib/geo-intelligence"

interface GeoMapProps {
  locations: LocationResult[]
  selectedLocation: LocationResult | null
}

export function GeoMap({ locations, selectedLocation }: GeoMapProps) {
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    // Dynamically load Leaflet CSS and JS
    if (typeof window !== "undefined" && !mapLoaded) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      document.head.appendChild(link)

      const script = document.createElement("script")
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
      script.onload = () => setMapLoaded(true)
      document.head.appendChild(script)
    }
  }, [mapLoaded])

  useEffect(() => {
    if (!mapLoaded || typeof window === "undefined") return

    const L = (window as any).L
    if (!L) return

    // Initialize map
    const mapContainer = document.getElementById("geo-map")
    if (!mapContainer) return

    // Clear existing map
    mapContainer.innerHTML = ""

    const center = selectedLocation
      ? [selectedLocation.lat, selectedLocation.lon]
      : locations.length > 0
        ? [locations[0].lat, locations[0].lon]
        : [23.8103, 90.4125] // Dhaka, Bangladesh

    const map = L.map("geo-map").setView(center, 13)

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map)

    // Add markers for all locations
    locations.forEach((location, index) => {
      const marker = L.marker([location.lat, location.lon]).addTo(map)
      marker.bindPopup(`
        <div class="p-2">
          <h3 class="font-bold">Location ${index + 1}</h3>
          <p><strong>Network:</strong> ${location.network}</p>
          <p><strong>Accuracy:</strong> ${location.accuracy}m</p>
          <p><strong>Address:</strong> ${location.address || "N/A"}</p>
        </div>
      `)

      // Add accuracy circle
      L.circle([location.lat, location.lon], {
        color: selectedLocation === location ? "#3b82f6" : "#94a3b8",
        fillColor: selectedLocation === location ? "#3b82f6" : "#94a3b8",
        fillOpacity: 0.1,
        radius: location.accuracy,
      }).addTo(map)

      if (selectedLocation === location) {
        marker.openPopup()
      }
    })

    // Fit bounds to show all markers
    if (locations.length > 1) {
      const bounds = L.latLngBounds(locations.map((loc) => [loc.lat, loc.lon]))
      map.fitBounds(bounds, { padding: [50, 50] })
    }

    return () => {
      map.remove()
    }
  }, [mapLoaded, locations, selectedLocation])

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">Map View</h3>
      <div id="geo-map" className="w-full h-[400px] rounded-lg border border-border overflow-hidden bg-muted">
        {!mapLoaded && (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Loading map...</p>
          </div>
        )}
      </div>
    </div>
  )
}
