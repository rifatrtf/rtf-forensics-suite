"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useSidebar } from "@/components/ui/sidebar"

interface AppHeaderProps {
  user: {
    username: string
    role: string
  }
}

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter()
  const { toggleSidebar } = useSidebar()

  const handleLogout = async () => {
    await fetch("/api/v1/auth/logout", {
      method: "POST",
      credentials: "include",
    })
    router.push("/login")
    router.refresh()
  }

  const getInitials = (name: string) => {
    return (
      name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || name.slice(0, 2).toUpperCase()
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card backdrop-blur-sm supports-[backdrop-filter]:bg-card/95">
      <div className="flex h-16 items-center gap-4 px-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="md:hidden text-foreground" onClick={toggleSidebar}>
            ☰
          </Button>
          <img
            src="/logo.png"
            alt="RTF Analyzer"
            className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => router.push("/dashboard")}
          />
          <span className="hidden md:inline text-sm font-semibold text-foreground">RTF ANALYZER</span>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            Logged in as: <span className="font-medium text-foreground capitalize">{user.role}</span>
          </span>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {getInitials(user.username)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{user.username}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
