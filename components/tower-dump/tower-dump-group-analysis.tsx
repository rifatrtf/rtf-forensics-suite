"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TowerDumpAnalyzer } from "@/lib/tower-dump-analysis"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, GitBranch, Activity } from "lucide-react"

interface TowerDumpGroupAnalysisProps {
  operatorData: Record<string, any[]>
}

export function TowerDumpGroupAnalysis({ operatorData }: TowerDumpGroupAnalysisProps) {
  const groups = useMemo(() => {
    const analyzer = new TowerDumpAnalyzer()

    Object.entries(operatorData).forEach(([operator, data]) => {
      analyzer.loadOperatorData(operator, data)
    })

    analyzer.mergeAllData()
    return analyzer.identifyGroups()
  }, [operatorData])

  const getIsolationBadge = (score: number) => {
    if (score > 70) return <Badge variant="destructive">High Isolation</Badge>
    if (score > 40) return <Badge className="bg-yellow-500">Moderate</Badge>
    return <Badge variant="secondary">Low Isolation</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Groups Detected</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{groups.length}</div>
            <p className="text-xs text-muted-foreground">Communication clusters</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Largest Group</CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{groups.length > 0 ? groups[0].size : 0}</div>
            <p className="text-xs text-muted-foreground">Members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{groups.reduce((sum, g) => sum + g.size, 0)}</div>
            <p className="text-xs text-muted-foreground">Across all groups</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Group & Hub Identification</CardTitle>
          <CardDescription>Network clusters and central communication hubs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Group ID</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Hub</TableHead>
                  <TableHead className="text-right">Internal Calls</TableHead>
                  <TableHead className="text-right">External Calls</TableHead>
                  <TableHead>Isolation Score</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {groups.slice(0, 20).map((group) => (
                  <TableRow key={group.id}>
                    <TableCell className="font-medium">{group.id}</TableCell>
                    <TableCell>
                      <Badge>{group.size} members</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{group.hub}</TableCell>
                    <TableCell className="text-right">{group.internalCalls}</TableCell>
                    <TableCell className="text-right">{group.externalCalls}</TableCell>
                    <TableCell>
                      {getIsolationBadge(group.isolationScore)}
                      <span className="ml-2 text-xs text-muted-foreground">{group.isolationScore.toFixed(1)}%</span>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
