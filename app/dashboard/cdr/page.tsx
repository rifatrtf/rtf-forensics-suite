"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileSpreadsheet, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CDRUploadForm } from "@/components/cdr/cdr-upload-form"
import { FieldMappingSection } from "@/components/cdr/field-mapping-section"
import { CDRAnalysisResults } from "@/components/cdr/cdr-analysis-results"

export default function CDRPage() {
  const [step, setStep] = useState<"upload" | "mapping" | "results">("upload")
  const [fileData, setFileData] = useState<any>(null)
  const [fieldMapping, setFieldMapping] = useState<any>(null)
  const [analysisResults, setAnalysisResults] = useState<any>(null)

  const handleFileUpload = (data: any) => {
    setFileData(data)
    setStep("mapping")
  }

  const handleMappingConfirm = (mapping: any) => {
    setFieldMapping(mapping)
    // Process data with mapping and generate results
    const results = processDataWithMapping(fileData, mapping)
    setAnalysisResults(results)
    setStep("results")
  }

  const handleReset = () => {
    setStep("upload")
    setFileData(null)
    setFieldMapping(null)
    setAnalysisResults(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <FileSpreadsheet className="w-8 h-8 text-primary" />
            এডভান্সড CDR অ্যানালাইজার
          </h1>
          <p className="text-muted-foreground">স্বয়ংক্রিয় ফাইল ম্যাপিং সহ CDR বিশ্লেষণ সিস্টেম</p>
        </div>
        {step !== "upload" && (
          <Button variant="outline" onClick={handleReset}>
            নতুন বিশ্লেষণ শুরু করুন
          </Button>
        )}
      </div>

      {/* Information Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          এই সিস্টেমটি সকল ধরনের CDR ফরম্যাট সাপোর্ট করে। ফাইল আপলোড করার পর স্বয়ংক্রিয়ভাবে ফিল্ড ডিটেক্ট করা হবে।
        </AlertDescription>
      </Alert>

      {/* Step 1: File Upload */}
      {step === "upload" && <CDRUploadForm onUpload={handleFileUpload} />}

      {/* Step 2: Field Mapping */}
      {step === "mapping" && fileData && (
        <FieldMappingSection rawData={fileData} onConfirm={handleMappingConfirm} onBack={handleReset} />
      )}

      {/* Step 3: Analysis Results */}
      {step === "results" && analysisResults && <CDRAnalysisResults results={analysisResults} />}

      {/* Developer Info */}
      <Card className="bg-muted/50">
        <CardContent className="p-4 text-center text-sm text-muted-foreground">
          ডেভেলপার: রিফাত আহম্মেদ | যোগাযোগ: ০১৭৬০৫০২২২২
        </CardContent>
      </Card>
    </div>
  )
}

// Data processing function
function processDataWithMapping(rawData: any[], mapping: any) {
  const result: any = {
    calls: [],
    stats: {
      totalCalls: 0,
      uniqueCallers: new Set(),
      uniqueReceivers: new Set(),
      callTypes: {},
      dateRange: { min: null, max: null },
      bParties: {},
      topBParties: [],
      totalDuration: 0,
    },
    aPartyNumber: null,
    imeiNumbers: new Set(),
    btsLocations: {},
    hourlyDistribution: Array(24).fill(0),
    dailyDistribution: {},
  }

  rawData.forEach((record) => {
    const call: any = {}

    // Extract mapped fields
    Object.keys(mapping).forEach((fieldName) => {
      const sourceField = mapping[fieldName]
      if (sourceField && record[sourceField] !== undefined) {
        call[fieldName] = record[sourceField]
      }
    })

    result.calls.push(call)
    updateStatistics(result, call)
  })

  result.stats.totalCalls = result.calls.length
  result.stats.topBParties = Object.entries(result.stats.bParties)
    .sort((a: any, b: any) => b[1].callCount - a[1].callCount)
    .slice(0, 50)
    .map(([number, stats]: any) => ({ number, ...stats }))

  return result
}

function updateStatistics(result: any, call: any) {
  const stats = result.stats

  if (call.caller) stats.uniqueCallers.add(call.caller)
  if (call.receiver) stats.uniqueReceivers.add(call.receiver)

  // Set A-Party number (most common caller)
  if (!result.aPartyNumber && call.caller) {
    result.aPartyNumber = call.caller
  }

  // Call types
  const callType = call.type || "Unknown"
  stats.callTypes[callType] = (stats.callTypes[callType] || 0) + 1

  // Duration
  const duration = Number.parseInt(call.duration) || 0
  stats.totalDuration += duration

  // Date range
  try {
    const callDate = new Date(call.timestamp)
    if (!stats.dateRange.min || callDate < new Date(stats.dateRange.min)) {
      stats.dateRange.min = call.timestamp
    }
    if (!stats.dateRange.max || callDate > new Date(stats.dateRange.max)) {
      stats.dateRange.max = call.timestamp
    }

    // Hourly distribution
    const hour = callDate.getHours()
    result.hourlyDistribution[hour]++

    // Daily distribution
    const dateKey = callDate.toISOString().split("T")[0]
    result.dailyDistribution[dateKey] = (result.dailyDistribution[dateKey] || 0) + 1
  } catch (e) {
    console.error("Date parsing error:", e)
  }

  // B-Party statistics
  if (call.receiver) {
    const bParty = call.receiver
    if (!stats.bParties[bParty]) {
      stats.bParties[bParty] = {
        callCount: 0,
        totalDuration: 0,
        firstCall: call.timestamp,
        lastCall: call.timestamp,
      }
    }

    const bPartyStats = stats.bParties[bParty]
    bPartyStats.callCount++
    bPartyStats.totalDuration += duration

    try {
      const callDate = new Date(call.timestamp)
      if (callDate < new Date(bPartyStats.firstCall)) {
        bPartyStats.firstCall = call.timestamp
      }
      if (callDate > new Date(bPartyStats.lastCall)) {
        bPartyStats.lastCall = call.timestamp
      }
    } catch (e) {
      console.error("B-Party date error:", e)
    }
  }

  // IMEI numbers
  if (call.imei) {
    result.imeiNumbers.add(call.imei)
  }

  // BTS Locations
  if (call.lac && call.ci) {
    const btsKey = `${call.lac}-${call.ci}`
    if (!result.btsLocations[btsKey]) {
      result.btsLocations[btsKey] = {
        lac: call.lac,
        ci: call.ci,
        callCount: 0,
      }
    }
    result.btsLocations[btsKey].callCount++
  }
}
