"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CDRStatistics } from "./cdr-statistics"
import { CDRCallsTable } from "./cdr-calls-table"
import { CDRBPartyAnalysis } from "./cdr-bparty-analysis"
import { CDRTimeline } from "./cdr-timeline"
import { CDRExportButtons } from "./cdr-export-buttons"

interface CDRAnalysisResultsProps {
  results: any
}

export function CDRAnalysisResults({ results }: CDRAnalysisResultsProps) {
  return (
    <div className="space-y-6">
      {/* Export Buttons */}
      <CDRExportButtons results={results} />

      {/* Statistics Overview */}
      <CDRStatistics stats={results.stats} aPartyNumber={results.aPartyNumber} />

      {/* Detailed Analysis Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>বিস্তারিত বিশ্লেষণ</CardTitle>
          <CardDescription>সকল CDR ডাটা এবং বিশ্লেষণ রিপোর্ট</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="calls" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="calls">সকল কল</TabsTrigger>
              <TabsTrigger value="bparty">B-পার্টি বিশ্লেষণ</TabsTrigger>
              <TabsTrigger value="timeline">টাইমলাইন</TabsTrigger>
              <TabsTrigger value="imei">IMEI তথ্য</TabsTrigger>
            </TabsList>

            <TabsContent value="calls" className="space-y-4">
              <CDRCallsTable calls={results.calls} />
            </TabsContent>

            <TabsContent value="bparty" className="space-y-4">
              <CDRBPartyAnalysis topBParties={results.stats.topBParties} />
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <CDRTimeline
                hourlyDistribution={results.hourlyDistribution}
                dailyDistribution={results.dailyDistribution}
              />
            </TabsContent>

            <TabsContent value="imei" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>IMEI নম্বর তথ্য</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">মোট IMEI নম্বর: {results.imeiNumbers.size}</p>
                    {results.imeiNumbers.size > 0 ? (
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="grid gap-2">
                          {Array.from(results.imeiNumbers).map((imei: any, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">#{index + 1}</span>
                              <span className="font-mono text-sm">{imei}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">কোনো IMEI তথ্য পাওয়া যায়নি</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
