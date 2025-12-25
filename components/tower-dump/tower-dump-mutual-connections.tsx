"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TowerDumpAnalyzer } from "@/lib/tower-dump-analysis"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Download } from "lucide-react"

interface TowerDumpMutualConnectionsProps {
  operatorData: Record<string, any[]>
}

export function TowerDumpMutualConnections({ operatorData }: TowerDumpMutualConnectionsProps) {
  const [minCalls, setMinCalls] = useState(3)
  const [searchTerm, setSearchTerm] = useState("")

  const mutualConnections = useMemo(() => {
    const analyzer = new TowerDumpAnalyzer()

    Object.entries(operatorData).forEach(([operator, data]) => {
      analyzer.loadOperatorData(operator, data)
    })

    analyzer.mergeAllData()
    return analyzer.detectMutualConnections(minCalls)
  }, [operatorData, minCalls])

  const filteredConnections = mutualConnections.filter(
    (conn) =>
      conn.partyA.includes(searchTerm) ||
      conn.partyB.includes(searchTerm) ||
      conn.operatorA.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conn.operatorB.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStrengthBadge = (strength: number) => {
    if (strength > 50) return <Badge variant="destructive">Very High</Badge>
    if (strength > 30) return <Badge className="bg-orange-500">High</Badge>
    if (strength > 15) return <Badge className="bg-yellow-500">Medium</Badge>
    return <Badge variant="secondary">Low</Badge>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mutual Connection Detection</CardTitle>
          <CardDescription>Identifies bidirectional communication indicating established relationships</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="min-calls">Minimum Mutual Calls</Label>
              <Input
                id="min-calls"
                type="number"
                value={minCalls}
                onChange={(e) => setMinCalls(Number.parseInt(e.target.value) || 3)}
                min={1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search numbers or operators"
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Actions</Label>
              <Button className="w-full bg-transparent" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Results
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detected Mutual Connections ({filteredConnections.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Party A</TableHead>
                  <TableHead>Party B</TableHead>
                  <TableHead>Operator A</TableHead>
                  <TableHead>Operator B</TableHead>
                  <TableHead className="text-right">A→B</TableHead>
                  <TableHead className="text-right">B→A</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Strength</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredConnections.slice(0, 50).map((conn, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-sm">{conn.partyA}</TableCell>
                    <TableCell className="font-mono text-sm">{conn.partyB}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{conn.operatorA}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{conn.operatorB}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{conn.aToB}</TableCell>
                    <TableCell className="text-right">{conn.bToA}</TableCell>
                    <TableCell className="text-right font-bold">{conn.total}</TableCell>
                    <TableCell>{getStrengthBadge(conn.strength)}</TableCell>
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
