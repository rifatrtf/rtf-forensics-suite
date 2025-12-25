"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TowerDumpAnalyzer } from "@/lib/tower-dump-analysis"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Link2, AlertTriangle, TrendingUp } from "lucide-react"

interface TowerDumpLinkAnalysisProps {
  operatorData: Record<string, any[]>
}

export function TowerDumpLinkAnalysis({ operatorData }: TowerDumpLinkAnalysisProps) {
  const links = useMemo(() => {
    const analyzer = new TowerDumpAnalyzer()

    Object.entries(operatorData).forEach(([operator, data]) => {
      analyzer.loadOperatorData(operator, data)
    })

    analyzer.mergeAllData()
    return analyzer.analyzeInterconnectionLinks()
  }, [operatorData])

  const crossOperatorLinks = links.filter((link) => link.linkType === "Cross-Operator")
  const highSuspicion = links.filter((link) => link.suspicionLevel === "High")

  const getSuspicionBadge = (level: string) => {
    if (level === "High") return <Badge variant="destructive">High Risk</Badge>
    if (level === "Medium") return <Badge className="bg-yellow-500">Medium Risk</Badge>
    return <Badge variant="secondary">Low Risk</Badge>
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cross-Operator Links</CardTitle>
            <Link2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{crossOperatorLinks.length}</div>
            <p className="text-xs text-muted-foreground">Detected connections</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Links</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{highSuspicion.length}</div>
            <p className="text-xs text-muted-foreground">Suspicious patterns</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Connections</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{links.reduce((sum, link) => sum + link.connectionCount, 0)}</div>
            <p className="text-xs text-muted-foreground">Across all links</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Interconnection Link Analysis</CardTitle>
          <CardDescription>Cross-operator communication patterns and hidden connections</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>From Operator</TableHead>
                  <TableHead>To Operator</TableHead>
                  <TableHead className="text-right">Connections</TableHead>
                  <TableHead>Time Pattern</TableHead>
                  <TableHead>Suspicion Level</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {links.slice(0, 50).map((link, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-sm">{link.from}</TableCell>
                    <TableCell className="font-mono text-sm">{link.to}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{link.fromOperator}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{link.toOperator}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">{link.connectionCount}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{link.timePattern}</Badge>
                    </TableCell>
                    <TableCell>{getSuspicionBadge(link.suspicionLevel)}</TableCell>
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
