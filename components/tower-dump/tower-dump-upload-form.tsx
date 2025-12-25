"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle } from "lucide-react"
import { parseTowerDumpFile } from "@/lib/tower-dump-analysis"

interface TowerDumpUploadFormProps {
  onDataLoaded: (operator: string, data: any[]) => void
}

export function TowerDumpUploadForm({ onDataLoaded }: TowerDumpUploadFormProps) {
  const [uploadStatus, setUploadStatus] = useState<Record<string, boolean>>({})

  const handleFileUpload = async (operator: string, file: File) => {
    try {
      const content = await file.text()
      const records = parseTowerDumpFile(content, operator)

      onDataLoaded(operator, records)
      setUploadStatus((prev) => ({ ...prev, [operator]: true }))
    } catch (error) {
      console.error("Error parsing file:", error)
    }
  }

  const OperatorUploadCard = ({
    operator,
    displayName,
    description,
  }: {
    operator: string
    displayName: string
    description: string
  }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center justify-between">
          {displayName}
          {uploadStatus[operator] && <CheckCircle className="h-5 w-5 text-green-500" />}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor={`file-${operator}`}>Upload Tower Dump File</Label>
          <Input
            id={`file-${operator}`}
            type="file"
            accept=".csv,.xlsx,.txt"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFileUpload(operator, file)
            }}
          />
          <p className="text-xs text-muted-foreground">Supports CSV, XLSX, and TXT formats</p>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <Tabs defaultValue="gp" className="space-y-4">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="gp">GP</TabsTrigger>
        <TabsTrigger value="robi">Robi/Airtel</TabsTrigger>
        <TabsTrigger value="bl">BanglaLink</TabsTrigger>
        <TabsTrigger value="teletalk">Teletalk</TabsTrigger>
      </TabsList>

      <TabsContent value="gp">
        <OperatorUploadCard
          operator="GP"
          displayName="Grameenphone (GP)"
          description="Upload GP tower dump data (017, 013 series)"
        />
      </TabsContent>

      <TabsContent value="robi">
        <OperatorUploadCard
          operator="Robi"
          displayName="Robi / Airtel"
          description="Upload Robi/Airtel tower dump data (018, 016 series)"
        />
      </TabsContent>

      <TabsContent value="bl">
        <OperatorUploadCard
          operator="BanglaLink"
          displayName="BanglaLink"
          description="Upload BanglaLink tower dump data (019, 014 series)"
        />
      </TabsContent>

      <TabsContent value="teletalk">
        <OperatorUploadCard
          operator="Teletalk"
          displayName="Teletalk"
          description="Upload Teletalk tower dump data (015 series)"
        />
      </TabsContent>
    </Tabs>
  )
}
