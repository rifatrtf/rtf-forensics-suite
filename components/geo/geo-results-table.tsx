"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"
import type { LocationResult } from "@/lib/geo-intelligence"
import { CellTowerGeoLocator } from "@/lib/geo-intelligence"

interface GeoResultsTableProps {
  locations: LocationResult[]
  onSelectLocation: (location: LocationResult) => void
}

export function GeoResultsTable({ locations, onSelectLocation }: GeoResultsTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(locations.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentLocations = locations.slice(startIndex, endIndex)

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Network</TableHead>
              <TableHead>Coordinates</TableHead>
              <TableHead>Accuracy</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentLocations.map((location, index) => (
              <TableRow key={startIndex + index}>
                <TableCell>{startIndex + index + 1}</TableCell>
                <TableCell>
                  <div className="font-medium">{location.network}</div>
                  <div className="text-xs text-muted-foreground">{location.networkCode}</div>
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {CellTowerGeoLocator.formatCoordinates(location.lat, location.lon)}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{location.accuracy}m</Badge>
                </TableCell>
                <TableCell className="max-w-[200px] truncate">{location.address || "N/A"}</TableCell>
                <TableCell>
                  <Badge variant="outline">{location.networkType}</Badge>
                </TableCell>
                <TableCell>
                  <Button size="sm" variant="ghost" onClick={() => onSelectLocation(location)}>
                    <MapPin className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, locations.length)} of {locations.length} results
          </p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
