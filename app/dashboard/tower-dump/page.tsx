"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TowerDumpUploadForm } from "@/components/tower-dump/tower-dump-upload-form"
import { TowerDumpMergedAnalysis } from "@/components/tower-dump/tower-dump-merged-analysis"
import { TowerDumpMutualConnections } from "@/components/tower-dump/tower-dump-mutual-connections"
import { TowerDumpGroupAnalysis } from "@/components/tower-dump/tower-dump-group-analysis"
import { TowerDumpLinkAnalysis } from "@/components/tower-dump/tower-dump-link-analysis"
import { Radio } from "lucide-react"

export default function TowerDumpPage() {
  const [operatorData, setOperatorData] = useState<Record<string, any[]>>({
    GP: [],
    Robi: [],
    BanglaLink: [],
    Teletalk: [],
  })

  const handleOperatorDataLoaded = (operator: string, data: any[]) => {
    setOperatorData((prev) => ({
      ...prev,
      [operator]: data,
    }))
  }

  const totalRecords = Object.values(operatorData).reduce((sum, data) => sum + data.length, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tower Dump Analyzer</h1>
        <p className="text-muted-foreground mt-2">Multi-operator forensic analysis and network intelligence</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">GP Records</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{operatorData.GP.length}</div>
            <p className="text-xs text-muted-foreground">Grameenphone</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Robi/Airtel</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{operatorData.Robi.length}</div>
            <p className="text-xs text-muted-foreground">Robi & Airtel</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">BanglaLink</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{operatorData.BanglaLink.length}</div>
            <p className="text-xs text-muted-foreground">BanglaLink</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Teletalk</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{operatorData.Teletalk.length}</div>
            <p className="text-xs text-muted-foreground">Government Operator</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="upload">Upload Data</TabsTrigger>
          <TabsTrigger value="merged">Merged Analysis</TabsTrigger>
          <TabsTrigger value="mutual">Mutual Connections</TabsTrigger>
          <TabsTrigger value="groups">Group Analysis</TabsTrigger>
          <TabsTrigger value="links">Link Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <TowerDumpUploadForm onDataLoaded={handleOperatorDataLoaded} />
        </TabsContent>

        <TabsContent value="merged" className="space-y-4">
          <TowerDumpMergedAnalysis operatorData={operatorData} />
        </TabsContent>

        <TabsContent value="mutual" className="space-y-4">
          <TowerDumpMutualConnections operatorData={operatorData} />
        </TabsContent>

        <TabsContent value="groups" className="space-y-4">
          <TowerDumpGroupAnalysis operatorData={operatorData} />
        </TabsContent>

        <TabsContent value="links" className="space-y-4">
          <TowerDumpLinkAnalysis operatorData={operatorData} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
