"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Loader2, MapPin } from "lucide-react"
import { geoLocator, type LocationResult } from "@/lib/geo-intelligence"

const formSchema = z.object({
  lac: z.string().min(1, "LAC is required"),
  cellId: z.string().min(1, "Cell ID is required"),
  network: z.string().min(1, "Network is required"),
  networkType: z.string().min(1, "Network type is required"),
})

interface GeoLookupFormProps {
  onLocationFound: (location: LocationResult) => void
}

export function GeoLookupForm({ onLocationFound }: GeoLookupFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lac: "",
      cellId: "",
      network: "470-01",
      networkType: "lte",
    },
  })

  const networks = geoLocator.getAvailableNetworks()
  const networkTypes = geoLocator.getNetworkTypes()

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/v1/geo/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lac: Number.parseInt(values.lac),
          cellId: Number.parseInt(values.cellId),
          network: values.network,
          networkType: values.networkType,
        }),
      })

      const result = await response.json()

      if (result.success && result.data) {
        onLocationFound(result.data)
        toast.success("Location found successfully!")
      } else {
        toast.error(result.error || "Failed to find location")
      }
    } catch (error) {
      toast.error("An error occurred while looking up the location")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="lac">LAC (Location Area Code)</Label>
        <Input id="lac" type="number" placeholder="Enter LAC" {...form.register("lac")} />
        {form.formState.errors.lac && <p className="text-sm text-destructive">{form.formState.errors.lac.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="cellId">Cell ID</Label>
        <Input id="cellId" type="number" placeholder="Enter Cell ID" {...form.register("cellId")} />
        {form.formState.errors.cellId && (
          <p className="text-sm text-destructive">{form.formState.errors.cellId.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="network">Network Operator</Label>
        <Select value={form.watch("network")} onValueChange={(value) => form.setValue("network", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select network" />
          </SelectTrigger>
          <SelectContent>
            {networks.map((network) => (
              <SelectItem key={network.code} value={network.code}>
                {network.name} ({network.code})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="networkType">Network Type</Label>
        <Select value={form.watch("networkType")} onValueChange={(value) => form.setValue("networkType", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            {networkTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Looking up...
          </>
        ) : (
          <>
            <MapPin className="mr-2 h-4 w-4" />
            Lookup Location
          </>
        )}
      </Button>
    </form>
  )
}
