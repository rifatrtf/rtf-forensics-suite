"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TowerDumpAnalyzer } from "@/lib/tower-dump-analysis"
import { Phone, Clock, TrendingUp, Users } from "lucide-react"

interface TowerDumpMergedAnalysisProps {
  operatorData: Record<string, any[]>
}

export function TowerDumpMergedAnalysis({ operatorData }: TowerDumpMergedAnalysisProps) {
  const stats = useMemo(() => {
    const analyzer = new TowerDumpAnalyzer()

    Object.entries(operatorData).forEach(([operator, data]) => {
      analyzer.loadOperatorData(operator, data)
    })

    const merged = analyzer.mergeAllData()

    const uniqueNumbers = new Set<string>()
    let totalDuration = 0
    const callTypes: Record<string, number> = {}

    merged.forEach((record) => {
      uniqueNumbers.add(record.partyA)
      uniqueNumbers.add(record.partyB)
      totalDuration += record.duration
      callTypes[record.callType] = (callTypes[record.callType] || 0) + 1
    })

    return {
      totalCalls: merged.length,
      uniqueNumbers: uniqueNumbers.size,
      avgDuration: merged.length > 0 ? Math.round(totalDuration / merged.length) : 0,
      callTypes,
    }
  }, [operatorData])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCalls.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Merged from all operators</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unique Numbers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.uniqueNumbers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Distinct phone numbers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgDuration}s</div>
            <p className="text-xs text-muted-foreground">Average call length</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Voice Calls</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(stats.callTypes.Voice || 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {stats.callTypes.SMS || 0} SMS, {stats.callTypes.Data || 0} Data
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Merged Dataset Overview</CardTitle>
          <CardDescription>Combined analysis across all mobile operators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Cross-operator calls detected</span>
              <span className="text-sm text-muted-foreground">Ready for link analysis</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Network graph generated</span>
              <span className="text-sm text-muted-foreground">{stats.uniqueNumbers} nodes</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Temporal data indexed</span>
              <span className="text-sm text-muted-foreground">Ready for pattern analysis</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
