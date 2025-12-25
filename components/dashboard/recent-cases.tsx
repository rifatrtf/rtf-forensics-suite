import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const cases = [
  {
    id: "CASE-2024-001",
    title: "Operation Thunder",
    status: "active",
    date: "2024-01-15",
    priority: "high",
  },
  {
    id: "CASE-2024-002",
    title: "CDR Investigation Alpha",
    status: "pending",
    date: "2024-01-14",
    priority: "medium",
  },
  {
    id: "CASE-2024-003",
    title: "Tower Analysis Beta",
    status: "active",
    date: "2024-01-13",
    priority: "high",
  },
  {
    id: "CASE-2024-004",
    title: "Link Tracing Gamma",
    status: "completed",
    date: "2024-01-12",
    priority: "low",
  },
]

const statusColors = {
  active: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  completed: "bg-muted text-muted-foreground",
}

const priorityColors = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-muted text-muted-foreground",
}

export function RecentCases() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Cases</CardTitle>
        <CardDescription>Latest case activity and updates</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{caseItem.title}</p>
                <p className="text-xs text-muted-foreground">{caseItem.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className={priorityColors[caseItem.priority as keyof typeof priorityColors]}>
                  {caseItem.priority}
                </Badge>
                <Badge variant="secondary" className={statusColors[caseItem.status as keyof typeof statusColors]}>
                  {caseItem.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
