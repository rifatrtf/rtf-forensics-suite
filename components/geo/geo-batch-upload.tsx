"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Upload, Loader2, FileSpreadsheet } from "lucide-react"
import * as XLSX from "xlsx"
import type { LocationResult } from "@/lib/geo-intelligence"

interface GeoBatchUploadProps {
  onBatchResults: (locations: LocationResult[]) => void
}

export function GeoBatchUpload({ onBatchResults }: GeoBatchUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsProcessing(true)
    try {
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data, { type: "array" })
      const worksheet = workbook.Sheets[workbook.SheetNames[0]]
      const jsonData = XLSX.utils.sheet_to_json(worksheet)

      // Parse tower data from Excel
      const towers = jsonData.map((row: any) => ({
        lac: Number.parseInt(row.LAC || row.lac),
        cellId: Number.parseInt(row.CellID || row.cellId || row.cell_id),
        network: row.Network || row.network || "470-01",
        networkType: row.NetworkType || row.network_type || "lte",
      }))

      if (towers.length === 0) {
        toast.error("No valid tower data found in file")
        return
      }

      // Process batch lookup
      const response = await fetch("/api/v1/geo/batch-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ towers }),
      })

      const result = await response.json()

      if (result.success) {
        const successfulLocations = result.results.filter((r: any) => r.success && r.data).map((r: any) => r.data)

        onBatchResults(successfulLocations)
        toast.success(`Batch processing complete: ${result.successful}/${result.total} successful`)
      } else {
        toast.error("Batch processing failed")
      }
    } catch (error) {
      console.error("Batch upload error:", error)
      toast.error("Failed to process file")
    } finally {
      setIsProcessing(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const downloadTemplate = () => {
    const template = [
      { LAC: 12345, CellID: 67890, Network: "470-01", NetworkType: "lte" },
      { LAC: 12346, CellID: 67891, Network: "470-02", NetworkType: "umts" },
    ]

    const ws = XLSX.utils.json_to_sheet(template)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Template")
    XLSX.writeFile(wb, "tower_lookup_template.xlsx")
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Upload Excel File</Label>
        <p className="text-sm text-muted-foreground">
          Upload an Excel file with columns: LAC, CellID, Network, NetworkType
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileUpload}
          className="hidden"
          id="batch-upload"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          className="w-full"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Upload Excel File
            </>
          )}
        </Button>

        <Button type="button" variant="ghost" onClick={downloadTemplate} className="w-full">
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Download Template
        </Button>
      </div>
    </div>
  )
}
