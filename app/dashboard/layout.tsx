import type React from "react"
import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { AppHeader } from "@/components/layout/app-header"
import { SidebarProvider } from "@/components/ui/sidebar"
import { DeveloperInfo } from "@/components/layout/developer-info"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session) {
    redirect("/login")
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <AppHeader user={{ username: session.username, role: session.role }} />
          <main className="flex-1 p-6 md:p-8 bg-background">{children}</main>
          <footer className="p-4 border-t border-border bg-card">
            <DeveloperInfo />
          </footer>
        </div>
      </div>
    </SidebarProvider>
  )
}
