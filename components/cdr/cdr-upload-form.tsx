"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileSpreadsheet, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import * as XLSX from "xlsx"

interface CDRUploadFormProps {
  onUpload: (data: any[]) => void
}

export function CDRUploadForm({ onUpload }: CDRUploadFormProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setError(null)
    }
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError("দয়া করে একটি CDR ফাইল নির্বাচন করুন")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const data = await file.arrayBuffer()
      const workbook = XLSX.read(data, { type: "array" })
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
      const rawData = XLSX.utils.sheet_to_json(firstSheet)

      if (rawData.length === 0) {
        throw new Error("ফাইলে কোনো ডাটা পাওয়া যায়নি")
      }

      onUpload(rawData)
    } catch (err: any) {
      setError(`ফাইল প্রসেস করতে সমস্যা হয়েছে: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          CDR ফাইল আপলোড করুন
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label
            htmlFor="cdr-file"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FileSpreadsheet className="w-12 h-12 mb-4 text-muted-foreground" />
              <p className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">ক্লিক করুন</span> অথবা ড্র্যাগ করুন
              </p>
              <p className="text-xs text-muted-foreground">XLSX, XLS, অথবা CSV ফরম্যাট সাপোর্টেড</p>
              {file && (
                <div className="mt-4 flex items-center gap-2 text-sm text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  {file.name}
                </div>
              )}
            </div>
            <input id="cdr-file" type="file" className="hidden" accept=".xlsx,.xls,.csv" onChange={handleFileChange} />
          </label>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {file && (
          <div className="space-y-2 p-4 bg-muted/50 rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">ফাইলের নাম:</span>
              <span className="font-medium">{file.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">ফাইলের সাইজ:</span>
              <span className="font-medium">{(file.size / 1024).toFixed(2)} KB</span>
            </div>
          </div>
        )}

        <Button onClick={handleAnalyze} disabled={!file || loading} className="w-full" size="lg">
          {loading ? (
            <>প্রসেসিং...</>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              বিশ্লেষণ করুন
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
