"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, ArrowLeft, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const STANDARD_FIELDS = {
  timestamp: {
    displayName: "কলের তারিখ/সময়",
    possibleMatches: ["StartTime", "Timestamp", "CallDate", "Date", "START", "start_time", "time", "call_time"],
  },
  caller: {
    displayName: "কলার নম্বর (A-Party)",
    possibleMatches: ["AParty", "Caller", "CallingNumber", "ORIG_NUM", "From", "Source", "Calling_Party"],
  },
  receiver: {
    displayName: "রিসিভার নম্বর (B-Party)",
    possibleMatches: ["BParty", "Receiver", "CalledNumber", "TERM_NUM", "To", "Destination", "Called_Party"],
  },
  duration: {
    displayName: "কল দৈর্ঘ্য (সেকেন্ড)",
    possibleMatches: ["Duration", "CallDuration", "CALLDURATION", "DURATION", "Call_Length", "call_duration"],
  },
  type: {
    displayName: "কলের ধরন",
    possibleMatches: ["CallType", "Type", "USAGETYPE", "CALL_TYPE", "ServiceType", "call_type"],
  },
  lac: {
    displayName: "লোকেশন এরিয়া কোড (LAC)",
    possibleMatches: ["LAC", "LocationAreaCode", "LACSTARTA", "LAC_ID", "lac"],
  },
  ci: {
    displayName: "সেল আইডি (CI)",
    possibleMatches: ["CI", "CellID", "CISTARTA", "CELL_ID", "cell_id"],
  },
  imei: {
    displayName: "ডিভাইস আইডি (IMEI)",
    possibleMatches: ["IMEI", "DeviceID", "IMEI_NUMBER", "imei"],
  },
}

interface FieldMappingSectionProps {
  rawData: any[]
  onConfirm: (mapping: Record<string, string>) => void
  onBack: () => void
}

export function FieldMappingSection({ rawData, onConfirm, onBack }: FieldMappingSectionProps) {
  const [detectedFields, setDetectedFields] = useState<Record<string, string | null>>({})
  const [customMapping, setCustomMapping] = useState<Record<string, string>>({})
  const [availableFields, setAvailableFields] = useState<string[]>([])
  const [unmappedFields, setUnmappedFields] = useState<string[]>([])

  useEffect(() => {
    if (rawData.length > 0) {
      detectFields()
    }
  }, [rawData])

  const detectFields = () => {
    const sampleRecord = rawData[0]
    const recordKeys = Object.keys(sampleRecord)
    setAvailableFields(recordKeys)

    const detected: Record<string, string | null> = {}
    const mappings: Record<string, string> = {}

    Object.keys(STANDARD_FIELDS).forEach((fieldName) => {
      const fieldInfo = STANDARD_FIELDS[fieldName as keyof typeof STANDARD_FIELDS]
      const matchedKey = fieldInfo.possibleMatches.find((possibleName) =>
        recordKeys.some((key) => key.toLowerCase() === possibleName.toLowerCase()),
      )

      detected[fieldName] = matchedKey || null
      if (matchedKey) {
        mappings[fieldName] = matchedKey
      }
    })

    setDetectedFields(detected)
    setCustomMapping(mappings)

    // Find unmapped fields
    const mappedValues = Object.values(mappings)
    const unmapped = recordKeys.filter((key) => !mappedValues.includes(key))
    setUnmappedFields(unmapped)
  }

  const handleFieldChange = (fieldName: string, value: string) => {
    setCustomMapping((prev) => ({
      ...prev,
      [fieldName]: value,
    }))
  }

  const handleConfirm = () => {
    onConfirm(customMapping)
  }

  const detectionRate = Object.values(detectedFields).filter(Boolean).length
  const totalFields = Object.keys(STANDARD_FIELDS).length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <CardTitle>ফিল্ড ম্যাপিং সেটআপ</CardTitle>
              <CardDescription>CDR ফিল্ড ম্যাপিং কনফিগার করুন</CardDescription>
            </div>
          </div>
          <Badge variant={detectionRate === totalFields ? "default" : "secondary"}>
            {detectionRate}/{totalFields} সনাক্তকৃত
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(STANDARD_FIELDS).map(([fieldName, fieldInfo]) => {
            const detectedValue = detectedFields[fieldName]
            return (
              <div key={fieldName} className="space-y-2">
                <Label htmlFor={fieldName}>{fieldInfo.displayName}</Label>
                <Select
                  value={customMapping[fieldName] || "auto"}
                  onValueChange={(value) => handleFieldChange(fieldName, value)}
                >
                  <SelectTrigger id={fieldName}>
                    <SelectValue placeholder="ফিল্ড নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">স্বয়ংক্রিয় সনাক্তকরণ</SelectItem>
                    {availableFields.map((field) => (
                      <SelectItem key={field} value={field}>
                        {field}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {detectedValue && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    স্বয়ংক্রিয়: {detectedValue}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {unmappedFields.length > 0 && (
          <div className="p-4 bg-muted/50 rounded-lg space-y-2">
            <h4 className="font-semibold text-sm">অতিরিক্ত ফিল্ড ({unmappedFields.length})</h4>
            <p className="text-xs text-muted-foreground">এই ফিল্ডগুলো বিশ্লেষণে ব্যবহৃত হবে না</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {unmappedFields.map((field) => (
                <Badge key={field} variant="outline" className="text-xs">
                  {field}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            পূর্ববর্তী
          </Button>
          <Button onClick={handleConfirm} className="flex-1">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            ম্যাপিং নিশ্চিত করুন
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
