"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Crown } from "lucide-react"

interface CDRBPartyAnalysisProps {
  topBParties: any[]
}

export function CDRBPartyAnalysis({ topBParties }: CDRBPartyAnalysisProps) {
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-yellow-500" />
          <div>
            <CardTitle>টপ ৫০ B-পার্টি বিশ্লেষণ</CardTitle>
            <CardDescription>সবচেয়ে বেশি যোগাযোগকৃত নম্বর</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <div className="max-h-[600px] overflow-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-muted">
                <TableRow>
                  <TableHead className="w-[50px]">র‍্যাংক</TableHead>
                  <TableHead>B-পার্টি নম্বর</TableHead>
                  <TableHead className="text-right">কল সংখ্যা</TableHead>
                  <TableHead className="text-right">মোট সময়</TableHead>
                  <TableHead>প্রথম কল</TableHead>
                  <TableHead>শেষ কল</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topBParties.map((bParty, index) => (
                  <TableRow key={bParty.number} className={index < 3 ? "bg-yellow-500/5" : ""}>
                    <TableCell className="font-bold">
                      {index + 1}
                      {index === 0 && <Crown className="inline w-3 h-3 ml-1 text-yellow-500" />}
                    </TableCell>
                    <TableCell className="font-mono">{bParty.number}</TableCell>
                    <TableCell className="text-right font-semibold">{bParty.callCount.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{formatDuration(bParty.totalDuration)}</TableCell>
                    <TableCell className="text-xs">{new Date(bParty.firstCall).toLocaleDateString("bn-BD")}</TableCell>
                    <TableCell className="text-xs">{new Date(bParty.lastCall).toLocaleDateString("bn-BD")}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
