"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GeoLookupForm } from "@/components/geo/geo-lookup-form"
import { GeoBatchUpload } from "@/components/geo/geo-batch-upload"
import { GeoMap } from "@/components/geo/geo-map"
import { GeoResultsTable } from "@/components/geo/geo-results-table"
import { GeoStatistics } from "@/components/geo/geo-statistics"
import { GeoExportButtons } from "@/components/geo/geo-export-buttons"
import type { LocationResult } from "@/lib/geo-intelligence"

export default function GeoIntelligencePage() {
  const [locations, setLocations] = useState<LocationResult[]>([])
  const [selectedLocation, setSelectedLocation] = useState<LocationResult | null>(null)

  const handleLocationFound = (location: LocationResult) => {
    setLocations((prev) => [...prev, location])
    setSelectedLocation(location)
  }

  const handleBatchResults = (results: LocationResult[]) => {
    setLocations((prev) => [...prev, ...results])
  }

  const handleClearAll = () => {
    setLocations([])
    setSelectedLocation(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Geo Intelligence</h1>
        <p className="text-muted-foreground">Cell Tower Geolocation & Analysis | সেল টাওয়ার জিওলোকেশন ও বিশ্লেষণ</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <Tabs defaultValue="single">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="single">Single Lookup</TabsTrigger>
              <TabsTrigger value="batch">Batch Upload</TabsTrigger>
            </TabsList>
            <TabsContent value="single" className="space-y-4">
              <GeoLookupForm onLocationFound={handleLocationFound} />
            </TabsContent>
            <TabsContent value="batch" className="space-y-4">
              <GeoBatchUpload onBatchResults={handleBatchResults} />
            </TabsContent>
          </Tabs>
        </Card>

        <Card className="p-6">
          <GeoMap locations={locations} selectedLocation={selectedLocation} />
        </Card>
      </div>

      {locations.length > 0 && (
        <>
          <GeoStatistics locations={locations} />

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Location Results</h2>
              <GeoExportButtons locations={locations} onClear={handleClearAll} />
            </div>
            <GeoResultsTable locations={locations} onSelectLocation={setSelectedLocation} />
          </Card>
        </>
      )}
    </div>
  )
}
