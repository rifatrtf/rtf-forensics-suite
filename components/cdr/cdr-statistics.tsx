import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Users, Clock, PhoneCall, User, Calendar } from "lucide-react"

interface CDRStatisticsProps {
  stats: any
  aPartyNumber: string | null
}

export function CDRStatistics({ stats, aPartyNumber }: CDRStatisticsProps) {
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">A-পার্টি নম্বর</CardTitle>
          <User className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-mono">{aPartyNumber || "N/A"}</div>
          <p className="text-xs text-muted-foreground mt-1">প্রধান নম্বর</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">মোট কল</CardTitle>
          <PhoneCall className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalCalls.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-1">সকল কল রেকর্ড</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">ইউনিক B-পার্টি</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.uniqueReceivers.size.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-1">মোট যোগাযোগ</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">মোট সময়</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatDuration(stats.totalDuration)}</div>
          <p className="text-xs text-muted-foreground mt-1">কল দৈর্ঘ্য</p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">তারিখ রেঞ্জ</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">শুরু:</span>
              <span className="font-medium">
                {stats.dateRange.min ? new Date(stats.dateRange.min).toLocaleDateString("bn-BD") : "N/A"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">শেষ:</span>
              <span className="font-medium">
                {stats.dateRange.max ? new Date(stats.dateRange.max).toLocaleDateString("bn-BD") : "N/A"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">কল টাইপ বিতরণ</CardTitle>
          <Phone className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {Object.entries(stats.callTypes).map(([type, count]: any) => (
              <div key={type} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{type}:</span>
                <span className="font-medium">{count.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
