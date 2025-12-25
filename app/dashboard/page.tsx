import { redirect } from "next/navigation"
import { getSession } from "@/lib/session"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentCases } from "@/components/dashboard/recent-cases"
import { ActivityChart } from "@/components/dashboard/activity-chart"

export default async function DashboardPage() {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session.username}</p>
      </div>

      <DashboardStats />

      <div className="grid gap-8 md:grid-cols-2">
        <ActivityChart />
        <RecentCases />
      </div>
    </div>
  )
}
