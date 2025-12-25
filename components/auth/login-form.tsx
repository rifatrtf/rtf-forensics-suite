"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getPoliceStationsByDivision } from "@/lib/police-stations"

export function LoginForm() {
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user")
  const [adminUsername, setAdminUsername] = useState("")
  const [adminPassword, setAdminPassword] = useState("")

  const [userDivision, setUserDivision] = useState("")
  const [userPoliceStation, setUserPoliceStation] = useState("")
  const [userPassword, setUserPassword] = useState("")

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    setError("")
    setAdminUsername("")
    setAdminPassword("")
    setUserDivision("")
    setUserPoliceStation("")
    setUserPassword("")
  }, [activeTab])

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!adminUsername || !adminPassword) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: adminUsername,
          password: adminPassword,
        }),
        credentials: "include",
      })

      const data = await response.json()

      if (response.ok && data.success) {
        router.push("/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Authentication failed")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!userDivision || !userPoliceStation || !userPassword) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          division: userDivision,
          policeStation: userPoliceStation,
          password: userPassword,
        }),
        credentials: "include",
      })

      const data = await response.json()

      if (response.ok && data.success) {
        router.push("/dashboard")
        router.refresh()
      } else {
        setError(data.error || "Authentication failed")
      }
    } catch (err) {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const stationsByDivision = getPoliceStationsByDivision()
  const divisionsArray = Object.keys(stationsByDivision)

  return (
    <Card className="border-border/50 shadow-lg backdrop-blur-sm bg-card/95">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-2xl font-semibold tracking-tight">Sign In</CardTitle>
        <CardDescription>Access the forensic intelligence system</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "user" | "admin")} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="user" className="data-[state=active]:shadow-sm transition-all duration-200">
              USER LOG IN
            </TabsTrigger>
            <TabsTrigger value="admin" className="data-[state=active]:shadow-sm transition-all duration-200">
              ADMIN LOG IN
            </TabsTrigger>
          </TabsList>

          <TabsContent value="user" className="space-y-4 animate-in fade-in slide-in-from-left-2 duration-300">
            <form onSubmit={handleUserSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="user-division" className="text-sm font-medium">
                  Division / বিভাগ
                </Label>
                <Select
                  value={userDivision}
                  onValueChange={(value) => {
                    setUserDivision(value)
                    setUserPoliceStation("") // Reset station when division changes
                  }}
                  disabled={loading}
                >
                  <SelectTrigger
                    id="user-division"
                    className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  >
                    <SelectValue placeholder="Select division / বিভাগ নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    {divisionsArray.map((division) => (
                      <SelectItem key={division} value={division} className="py-2.5">
                        {division}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="user-station" className="text-sm font-medium">
                  Police Station / থানা
                </Label>
                <Select
                  value={userPoliceStation}
                  onValueChange={setUserPoliceStation}
                  disabled={loading || !userDivision}
                >
                  <SelectTrigger
                    id="user-station"
                    className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  >
                    <SelectValue
                      placeholder={userDivision ? "Select station / থানা নির্বাচন করুন" : "Select division first"}
                    />
                  </SelectTrigger>
                  <SelectContent className="max-h-[320px]">
                    {userDivision &&
                      stationsByDivision[userDivision]?.map((station) => (
                        <SelectItem key={station.value} value={station.value} className="py-2.5">
                          {station.labelBn} ({station.label})
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="user-password" className="text-sm font-medium">
                  Password / পাসওয়ার্ড
                </Label>
                <Input
                  id="user-password"
                  type="password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-base font-medium shadow-sm transition-all duration-200 hover:shadow-md"
                disabled={loading || !userDivision || !userPoliceStation}
              >
                {loading ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Signing in...
                  </>
                ) : (
                  "Sign In / সাইন ইন"
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="admin" className="space-y-4 animate-in fade-in slide-in-from-right-2 duration-300">
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="admin-username" className="text-sm font-medium">
                  Username
                </Label>
                <Input
                  id="admin-username"
                  type="text"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  required
                  disabled={loading}
                  className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-password" className="text-sm font-medium">
                  Password
                </Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="h-11 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-base font-medium shadow-sm transition-all duration-200 hover:shadow-md"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner className="mr-2 h-4 w-4" />
                    Signing in...
                  </>
                ) : (
                  "Sign In as Admin"
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
