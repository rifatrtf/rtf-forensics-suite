import { Card, CardContent } from "@/components/ui/card"
import { FolderOpen, Radio, TrendingUp, Users } from "lucide-react"

const stats = [
  {
    title: "Active Cases",
    value: "47",
    change: "+12.5%",
    icon: FolderOpen,
    trend: "up",
  },
  {
    title: "CDR Records",
    value: "2.4M",
    change: "+8.2%",
    icon: Radio,
    trend: "up",
  },
  {
    title: "Analyzed Today",
    value: "1,247",
    change: "+23.1%",
    icon: TrendingUp,
    trend: "up",
  },
  {
    title: "Active Users",
    value: "24",
    change: "+2",
    icon: Users,
    trend: "up",
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-success">{stat.change}</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
