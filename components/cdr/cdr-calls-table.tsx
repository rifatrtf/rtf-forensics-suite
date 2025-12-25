"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

interface CDRCallsTableProps {
  calls: any[]
}

export function CDRCallsTable({ calls }: CDRCallsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 50

  const filteredCalls = calls.filter((call) =>
    Object.values(call).some((value) => String(value).toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const totalPages = Math.ceil(filteredCalls.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedCalls = filteredCalls.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="খুঁজুন..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="pl-10"
          />
        </div>
        <span className="text-sm text-muted-foreground whitespace-nowrap">{filteredCalls.length} রেকর্ড</span>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <div className="max-h-[600px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-muted">
              <TableRow>
                <TableHead className="w-[50px]">#</TableHead>
                <TableHead>তারিখ/সময়</TableHead>
                <TableHead>কলার</TableHead>
                <TableHead>রিসিভার</TableHead>
                <TableHead>দৈর্ঘ্য</TableHead>
                <TableHead>টাইপ</TableHead>
                <TableHead>LAC</TableHead>
                <TableHead>CI</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedCalls.map((call, index) => (
                <TableRow key={startIndex + index}>
                  <TableCell className="font-medium">{startIndex + index + 1}</TableCell>
                  <TableCell className="text-xs">
                    {call.timestamp ? new Date(call.timestamp).toLocaleString("bn-BD") : "N/A"}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{call.caller || "N/A"}</TableCell>
                  <TableCell className="font-mono text-xs">{call.receiver || "N/A"}</TableCell>
                  <TableCell>{call.duration ? `${call.duration}s` : "N/A"}</TableCell>
                  <TableCell>
                    <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">
                      {call.type || "Unknown"}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs">{call.lac || "N/A"}</TableCell>
                  <TableCell className="text-xs">{call.ci || "N/A"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            পূর্ববর্তী
          </Button>
          <span className="text-sm text-muted-foreground">
            পৃষ্ঠা {currentPage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            পরবর্তী
          </Button>
        </div>
      )}
    </div>
  )
}
