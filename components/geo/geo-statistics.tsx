"use client"

import { Card } from "@/components/ui/card"
import { MapPin, Satellite, TrendingUp, Target } from "lucide-react"
import type { LocationResult } from "@/lib/geo-intelligence"
import { CellTowerGeoLocator } from "@/lib/geo-intelligence"

interface GeoStatisticsProps {
  locations: LocationResult[]
}

export function GeoStatistics({ locations }: GeoStatisticsProps) {
  if (locations.length === 0) return null

  const coordinates = locations.map((loc) => ({ lat: loc.lat, lon: loc.lon }))
  const centroid = CellTowerGeoLocator.calculateCentroid(coordinates)

  const distances = coordinates.map((coord) => CellTowerGeoLocator.calculateDistance(coord, centroid))
  const maxDistance = Math.max(...distances)
  const avgDistance = distances.reduce((a, b) => a + b, 0) / distances.length

  const avgAccuracy = locations.reduce((sum, loc) => sum + loc.accuracy, 0) / locations.length

  const areaCoverage = Math.PI * Math.pow(maxDistance, 2)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Locations</p>
            <p className="text-2xl font-bold">{locations.length}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg Accuracy</p>
            <p className="text-2xl font-bold">{Math.round(avgAccuracy)}m</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg Distance</p>
            <p className="text-2xl font-bold">{Math.round(avgDistance)}m</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
            <Satellite className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Coverage Area</p>
            <p className="text-2xl font-bold">{(areaCoverage / 1000000).toFixed(2)} km²</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
