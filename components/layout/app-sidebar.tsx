"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FolderOpen, Radio, MapPin, Network, FileText, Users, Settings } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const navigationItems = [
  {
    title: "Overview",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Cases", href: "/dashboard/cases", icon: FolderOpen },
    ],
  },
  {
    title: "Analysis",
    items: [
      { title: "CDR Analysis", href: "/dashboard/cdr", icon: Radio },
      { title: "Tower Dump Analyzer", href: "/dashboard/tower-dump", icon: MapPin },
      { title: "Link Analysis", href: "/dashboard/link", icon: Network },
      { title: "Geo Intelligence", href: "/dashboard/geo", icon: MapPin },
    ],
  },
  {
    title: "Reports",
    items: [{ title: "Reports", href: "/dashboard/reports", icon: FileText }],
  },
  {
    title: "Administration",
    items: [
      { title: "Users", href: "/dashboard/users", icon: Users },
      { title: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarContent>
        <div className="px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="RTF Analyzer" className="w-10 h-10 object-contain" />
            <div>
              <h2 className="text-sm font-bold text-foreground">RTF ANALYZER</h2>
              <p className="text-xs text-muted-foreground">Bangladesh Police</p>
            </div>
          </div>
        </div>

        {navigationItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive}>
                        <Link href={item.href}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
