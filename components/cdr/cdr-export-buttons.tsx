"use client"

import { Button } from "@/components/ui/button"
import { FileSpreadsheet, Printer } from "lucide-react"
import * as XLSX from "xlsx"

interface CDRExportButtonsProps {
  results: any
}

export function CDRExportButtons({ results }: CDRExportButtonsProps) {
  const exportToExcel = () => {
    const wb = XLSX.utils.book_new()

    // All Calls Sheet
    const callsData = results.calls.map((call: any, index: number) => ({
      "#": index + 1,
      "তারিখ/সময়": call.timestamp,
      কলার: call.caller,
      রিসিভার: call.receiver,
      দৈর্ঘ্য: call.duration,
      টাইপ: call.type,
      LAC: call.lac,
      CI: call.ci,
      IMEI: call.imei,
    }))
    const wsСalls = XLSX.utils.json_to_sheet(callsData)
    XLSX.utils.book_append_sheet(wb, wsСalls, "All Calls")

    // Top B-Parties Sheet
    const bPartyData = results.stats.topBParties.map((bp: any, index: number) => ({
      র‍্যাংক: index + 1,
      "B-পার্টি": bp.number,
      "কল সংখ্যা": bp.callCount,
      "মোট সময়": bp.totalDuration,
      "প্রথম কল": bp.firstCall,
      "শেষ কল": bp.lastCall,
    }))
    const wsBParty = XLSX.utils.json_to_sheet(bPartyData)
    XLSX.utils.book_append_sheet(wb, wsBParty, "Top B-Parties")

    // Statistics Sheet
    const statsData = [
      { পরিসংখ্যান: "A-পার্টি নম্বর", মান: results.aPartyNumber || "N/A" },
      { পরিসংখ্যান: "মোট কল", মান: results.stats.totalCalls },
      { পরিসংখ্যান: "ইউনিক B-পার্টি", মান: results.stats.uniqueReceivers.size },
      { পরিসংখ্যান: "মোট সময় (সেকেন্ড)", মান: results.stats.totalDuration },
      { পরিসংখ্যান: "তারিখ (শুরু)", মান: results.stats.dateRange.min },
      { পরিসংখ্যান: "তারিখ (শেষ)", মান: results.stats.dateRange.max },
    ]
    const wsStats = XLSX.utils.json_to_sheet(statsData)
    XLSX.utils.book_append_sheet(wb, wsStats, "Statistics")

    XLSX.writeFile(wb, `CDR_Analysis_${new Date().toISOString().split("T")[0]}.xlsx`)
  }

  const exportToPDF = () => {
    window.print()
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center print:hidden">
      <Button onClick={exportToExcel} variant="default">
        <FileSpreadsheet className="w-4 h-4 mr-2" />
        Excel এ ডাউনলোড
      </Button>
      <Button onClick={exportToPDF} variant="outline">
        <Printer className="w-4 h-4 mr-2" />
        প্রিন্ট করুন
      </Button>
    </div>
  )
}
