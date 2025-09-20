"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { MapPin, Home, TreePine, Droplets, Mountain, Navigation } from "lucide-react"

interface LocalMapProps {
  district: string
}

interface Parcel {
  id: string
  claimant: string
  type: "IFR" | "CFR" | "CR"
  area: number
  status: "approved" | "pending" | "rejected"
  coordinates: { x: number; y: number }
  assets: string[]
}

const mockParcels: Parcel[] = [
  {
    id: "FRA/MP/BPL/001",
    claimant: "Ramesh Kumar",
    type: "IFR",
    area: 2.5,
    status: "approved",
    coordinates: { x: 150, y: 120 },
    assets: ["homestead", "pond"],
  },
  {
    id: "FRA/MP/BPL/002",
    claimant: "Sunita Devi",
    type: "CFR",
    area: 15.0,
    status: "pending",
    coordinates: { x: 200, y: 180 },
    assets: ["forest", "water_body"],
  },
  {
    id: "FRA/MP/BPL/003",
    claimant: "Mohan Singh",
    type: "CR",
    area: 8.2,
    status: "approved",
    coordinates: { x: 120, y: 200 },
    assets: ["grazing_land"],
  },
]

export function LocalMap({ district }: LocalMapProps) {
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null)
  const [activeFilters, setActiveFilters] = useState({
    ifr: true,
    cfr: true,
    cr: true,
    approved: true,
    pending: true,
    rejected: false,
  })

  const getParcelColor = (parcel: Parcel) => {
    if (parcel.status === "approved") return "#22c55e"
    if (parcel.status === "pending") return "#f59e0b"
    return "#ef4444"
  }

  const getAssetIcon = (asset: string) => {
    switch (asset) {
      case "homestead":
        return <Home className="h-3 w-3" />
      case "forest":
        return <TreePine className="h-3 w-3" />
      case "pond":
      case "water_body":
        return <Droplets className="h-3 w-3" />
      case "grazing_land":
        return <Mountain className="h-3 w-3" />
      default:
        return <MapPin className="h-3 w-3" />
    }
  }

  const filteredParcels = mockParcels.filter((parcel) => {
    const typeFilter = activeFilters[parcel.type.toLowerCase() as keyof typeof activeFilters]
    const statusFilter = activeFilters[parcel.status as keyof typeof activeFilters]
    return typeFilter && statusFilter
  })

  return (
    <div className="space-y-4">
      {/* Map Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Select defaultValue="satellite">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="satellite">Satellite View</SelectItem>
              <SelectItem value="terrain">Terrain</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Villages</SelectItem>
              <SelectItem value="khajuri">Khajuri Kalan</SelectItem>
              <SelectItem value="berasia">Berasia</SelectItem>
              <SelectItem value="phanda">Phanda</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button variant="outline" size="sm">
          <Navigation className="h-4 w-4 mr-2" />
          My Location
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Map Area */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{district} District - FRA Parcels</CardTitle>
              <CardDescription>Interactive map showing claimed forest rights areas and assets</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative h-96 bg-gradient-to-br from-green-200 via-green-100 to-blue-100 rounded-lg overflow-hidden">
                {/* Simulated satellite/terrain background */}
                <div className="absolute inset-0 opacity-30">
                  <div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23059669' fillOpacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                </div>

                {/* Forest areas */}
                <svg className="absolute inset-0 w-full h-full">
                  {/* Forest patches */}
                  <path
                    d="M50 50 Q100 30 150 50 Q200 70 250 50 Q300 30 350 50 L350 150 Q300 170 250 150 Q200 130 150 150 Q100 170 50 150 Z"
                    fill="rgba(34, 197, 94, 0.3)"
                    stroke="rgba(34, 197, 94, 0.6)"
                    strokeWidth="1"
                  />

                  {/* Water bodies */}
                  <ellipse cx="180" cy="250" rx="40" ry="20" fill="rgba(59, 130, 246, 0.4)" />
                  <ellipse cx="280" cy="180" rx="25" ry="15" fill="rgba(59, 130, 246, 0.4)" />

                  {/* FRA Parcels */}
                  {filteredParcels.map((parcel) => (
                    <g key={parcel.id}>
                      <rect
                        x={parcel.coordinates.x - 15}
                        y={parcel.coordinates.y - 10}
                        width="30"
                        height="20"
                        fill={getParcelColor(parcel)}
                        fillOpacity="0.7"
                        stroke="white"
                        strokeWidth="2"
                        rx="2"
                        className="cursor-pointer hover:opacity-90 transition-opacity"
                        onClick={() => setSelectedParcel(parcel)}
                      />
                      <text
                        x={parcel.coordinates.x}
                        y={parcel.coordinates.y + 25}
                        textAnchor="middle"
                        className="text-xs font-medium fill-gray-700"
                      >
                        {parcel.id.split("/").pop()}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Parcel Details Popup */}
                {selectedParcel && (
                  <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm">{selectedParcel.claimant}</h3>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedParcel(null)}>
                        ×
                      </Button>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Claim ID:</span>
                        <span className="font-medium">{selectedParcel.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <Badge variant="outline">{selectedParcel.type}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Area:</span>
                        <span className="font-medium">{selectedParcel.area} acres</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <Badge
                          variant={
                            selectedParcel.status === "approved"
                              ? "default"
                              : selectedParcel.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {selectedParcel.status}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Assets:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedParcel.assets.map((asset, index) => (
                            <div key={index} className="flex items-center gap-1 text-xs bg-muted px-2 py-1 rounded">
                              {getAssetIcon(asset)}
                              {asset.replace("_", " ")}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" className="w-full mt-3">
                      View Full Details
                    </Button>
                  </div>
                )}

                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <h4 className="text-sm font-medium mb-2">Legend</h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded" />
                      <span>Approved Claims</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-amber-500 rounded" />
                      <span>Pending Claims</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-400 rounded-full" />
                      <span>Water Bodies</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-300 rounded" />
                      <span>Forest Areas</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Info Panel */}
        <div className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Filter Parcels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Claim Type</h4>
                <div className="space-y-2">
                  {[
                    { key: "ifr", label: "Individual (IFR)" },
                    { key: "cfr", label: "Community (CFR)" },
                    { key: "cr", label: "Community Rights (CR)" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.key}
                        checked={activeFilters[item.key as keyof typeof activeFilters]}
                        onCheckedChange={(checked) => setActiveFilters((prev) => ({ ...prev, [item.key]: checked }))}
                      />
                      <label htmlFor={item.key} className="text-sm">
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Status</h4>
                <div className="space-y-2">
                  {[
                    { key: "approved", label: "Approved" },
                    { key: "pending", label: "Pending" },
                    { key: "rejected", label: "Rejected" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={item.key}
                        checked={activeFilters[item.key as keyof typeof activeFilters]}
                        onCheckedChange={(checked) => setActiveFilters((prev) => ({ ...prev, [item.key]: checked }))}
                      />
                      <label htmlFor={item.key} className="text-sm">
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Area Summary */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Area Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center">
                <div className="text-xl font-bold text-primary">156</div>
                <div className="text-xs text-muted-foreground">Total Parcels</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div>
                  <div className="text-sm font-semibold text-green-600">89</div>
                  <div className="text-xs text-muted-foreground">Approved</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-amber-600">67</div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
              </div>
              <div className="text-center pt-2 border-t">
                <div className="text-sm font-semibold">2,847 acres</div>
                <div className="text-xs text-muted-foreground">Total Area</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
