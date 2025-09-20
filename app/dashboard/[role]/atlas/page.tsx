"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Map, Satellite, Layers, Download, Share, Maximize2, Filter, Info, MapPin } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import "./atlas.css"
import { LocalMap } from "@/components/local-map"
import { MapContainer, TileLayer , Polygon} from "react-leaflet"
import "leaflet/dist/leaflet.css";



export default function AtlasPage({ params }: { params: { role: string } }) {

  interface StateData {
    name: string
    totalClaims: number
    approvedClaims: number
    pendingClaims: number
    approvalRate: number
    coordinates: { lat: number; lng: number }
  }

  const stateData: StateData[] = [
    {
      name: "Madhya Pradesh",
      totalClaims: 234567,
      approvedClaims: 156789,
      pendingClaims: 77778,
      approvalRate: 66.8,
      coordinates: { lat: 23.2599, lng: 77.4126 },
    },
    {
      name: "Odisha",
      totalClaims: 189234,
      approvedClaims: 134567,
      pendingClaims: 54667,
      approvalRate: 71.1,
      coordinates: { lat: 20.9517, lng: 85.0985 },
    },
    {
      name: "Jharkhand",
      totalClaims: 167890,
      approvedClaims: 98765,
      pendingClaims: 69125,
      approvalRate: 58.8,
      coordinates: { lat: 23.6102, lng: 85.2799 },
    },
    {
      name: "Chhattisgarh",
      totalClaims: 145678,
      approvedClaims: 109876,
      pendingClaims: 35802,
      approvalRate: 75.4,
      coordinates: { lat: 21.2787, lng: 81.8661 },
    },
    {
      name: "Maharashtra",
      totalClaims: 123456,
      approvedClaims: 87654,
      pendingClaims: 35802,
      approvalRate: 71.0,
      coordinates: { lat: 19.7515, lng: 75.7139 },
    },
  ]


  const [mapView, setMapView] = useState("national")
  const [selectedRegion, setSelectedRegion] = useState("india")

  const getUserRole = () => {
    switch (params.role) {
      case "ministry":
        return "ministry"
      case "district":
        return "district"
      case "ngo":
        return "ngo"
      case "admin":
        return "admin"
      default:
        return "ministry"
    }
  }

  const getUserName = () => {
    const roleNames = {
      ministry: "Ministry Official",
      district: "District Officer",
      ngo: "NGO Field Officer",
      admin: "System Administrator",
    }
    return roleNames[getUserRole() as keyof typeof roleNames]
  }

  const [selectedState, setSelectedState] = useState<StateData | null>(null)
  const [activeLayer, setActiveLayer] = useState("claims")
  const [showLegend, setShowLegend] = useState(true)
  const [opacity, setOpacity] = useState([80])

  const layers = [
    { id: "claims", name: "FRA Claims", color: "bg-blue-500", active: true },
    { id: "forest", name: "Forest Cover", color: "bg-green-500", active: true },
    { id: "villages", name: "Villages", color: "bg-orange-500", active: false },
    { id: "boundaries", name: "Administrative", color: "bg-purple-500", active: true },
  ]

  const handleStateClick = (state: StateData) => {
    setSelectedState(state)
  }
  const markers = [
    {
      geocode: [48.86, 2.3522],
      popUp: "Hello, I am pop up 1"
    },
    {
      geocode: [48.85, 2.3522],
      popUp: "Hello, I am pop up 2"
    },
    {
      geocode: [48.855, 2.34],
      popUp: "Hello, I am pop up 3"
    }
  ];
  const madhyaPradeshCoords = [
    [23.2599, 77.4126], // Bhopal
    [22.7196, 75.8577], // Indore
    [25.4358, 81.8463], // Rewa-ish
    [24.5854, 80.8322], // Satna
  ]

  return (
    <DashboardLayout userRole={getUserRole()} userName={getUserName()}>
      <div className="space-y-6 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">FRA Atlas</h1>
            <p className="text-muted-foreground">
              Interactive geospatial visualization of Forest Rights Act implementation
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share View
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Map
            </Button>
            <Button size="sm">
              <Maximize2 className="h-4 w-4 mr-2" />
              Fullscreen
            </Button>
          </div>
        </div>

        {/* Map Type Selector */}
        <div className="flex items-center gap-4">
          <Select value={mapView} onValueChange={setMapView}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="national">
                <div className="flex items-center gap-2">
                  <Map className="h-4 w-4" />
                  National View
                </div>
              </SelectItem>
              <SelectItem value="regional">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4" />
                  Regional View
                </div>
              </SelectItem>
              <SelectItem value="local">
                <div className="flex items-center gap-2">
                  <Satellite className="h-4 w-4" />
                  Local Parcels
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          {mapView === "regional" && (
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="india">All India</SelectItem>
                <SelectItem value="mp">Madhya Pradesh</SelectItem>
                <SelectItem value="odisha">Odisha</SelectItem>
                <SelectItem value="jharkhand">Jharkhand</SelectItem>
                <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
              </SelectContent>
            </Select>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <Badge variant="outline" className="bg-green-50 text-green-700">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
              Live Data
            </Badge>
            <span className="text-sm text-muted-foreground">Last updated: 2 hours ago</span>
          </div>
        </div>

        {/* Map Content */}
        <Tabs defaultValue="map" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="analytics">Spatial Analytics</TabsTrigger>
            <TabsTrigger value="reports">Map Reports</TabsTrigger>
            <TabsTrigger value="tools">GIS Tools</TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="space-y-4">
            {mapView === "regional" && <div className="space-y-4">
              {/* Map Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Select defaultValue="india">
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="india">All India</SelectItem>
                      <SelectItem value="central">Central India</SelectItem>
                      <SelectItem value="eastern">Eastern States</SelectItem>
                      <SelectItem value="western">Western States</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>

                  <Button variant="outline" size="sm">
                    <Layers className="h-4 w-4 mr-2" />
                    Layers
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize2 className="h-4 w-4 mr-2" />
                    Fullscreen
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Map Area */}
                <div className="lg:col-span-3">
                  <Card>
                    <CardContent className="p-0">
                      <div className="relative h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden">
                        {/* Simulated India Map */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {/* <svg viewBox="0 0 400 300" className="w-full h-full">
                    
                    <path
                      d="M100 50 L120 40 L140 45 L160 40 L180 50 L200 45 L220 55 L240 60 L250 80 L260 100 L270 120 L275 140 L280 160 L275 180 L270 200 L260 220 L240 240 L220 250 L200 255 L180 250 L160 245 L140 240 L120 235 L100 230 L80 220 L70 200 L65 180 L70 160 L75 140 L80 120 L85 100 L90 80 L95 60 Z"
                      fill="rgba(34, 197, 94, 0.2)"
                      stroke="rgba(34, 197, 94, 0.6)"
                      strokeWidth="2"
                    />

                    
                    {stateData.map((state, index) => (
                      <g key={state.name}>
                        <circle
                          cx={120 + index * 30}
                          cy={100 + index * 20}
                          r={Math.sqrt(state.totalClaims / 1000)}
                          fill={state.approvalRate > 70 ? "#22c55e" : state.approvalRate > 60 ? "#f59e0b" : "#ef4444"}
                          fillOpacity="0.7"
                          stroke="white"
                          strokeWidth="2"
                          className="cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => handleStateClick(state)}
                        />
                        <text
                          x={120 + index * 30}
                          y={130 + index * 20}
                          textAnchor="middle"
                          className="text-xs font-medium fill-gray-700"
                        >
                          {state.name.split(" ")[0]}
                        </text>
                      </g>
                    ))}
                  </svg> */}
                          <MapContainer center={[23.2599, 77.4126]} zoom={5} className="h-96 w-full rounded-lg">
                            <TileLayer
                              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                              url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
                            />
                            <Polygon
                              positions={madhyaPradeshCoords}
                              pathOptions={{ color: "blue", weight: 2, fillColor: "lightblue", fillOpacity: 0.4 }}
                            />
                          </MapContainer>
                        </div>

                        {/* Map Legend */}
                        {showLegend && (
                          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                            <h4 className="text-sm font-medium mb-2">Claims by Approval Rate</h4>
                            <div className="space-y-1 text-xs">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full" />
                                <span>Above 70%</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-amber-500 rounded-full" />
                                <span>60-70%</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-red-500 rounded-full" />
                                <span>Below 60%</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* State Info Popup */}
                        {selectedState && (
                          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold">{selectedState.name}</h3>
                              <Button variant="ghost" size="sm" onClick={() => setSelectedState(null)}>
                                ×
                              </Button>
                            </div>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Total Claims:</span>
                                <span className="font-medium">{selectedState.totalClaims.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Approved:</span>
                                <span className="font-medium text-green-600">
                                  {selectedState.approvedClaims.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Pending:</span>
                                <span className="font-medium text-amber-600">
                                  {selectedState.pendingClaims.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Approval Rate:</span>
                                <Badge variant={selectedState.approvalRate > 70 ? "default" : "secondary"}>
                                  {selectedState.approvalRate}%
                                </Badge>
                              </div>
                            </div>
                            <Button size="sm" className="w-full mt-3">
                              View Details
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Controls Panel */}
                <div className="space-y-4">
                  {/* Layer Controls */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Layers className="h-4 w-4" />
                        Map Layers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {layers.map((layer) => (
                        <div key={layer.id} className="flex items-center space-x-2">
                          <Checkbox id={layer.id} defaultChecked={layer.active} />
                          <div className={`w-3 h-3 rounded ${layer.color}`} />
                          <label htmlFor={layer.id} className="text-sm font-medium">
                            {layer.name}
                          </label>
                        </div>
                      ))}

                      <div className="pt-2 border-t">
                        <label className="text-sm font-medium">Opacity</label>
                        <Slider value={opacity} onValueChange={setOpacity} max={100} step={10} className="mt-2" />
                        <div className="text-xs text-muted-foreground mt-1">{opacity[0]}%</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Stats */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Info className="h-4 w-4" />
                        Quick Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">28.5L</div>
                        <div className="text-xs text-muted-foreground">Total Claims</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div>
                          <div className="text-lg font-semibold text-green-600">19.2L</div>
                          <div className="text-xs text-muted-foreground">Approved</div>
                        </div>
                        <div>
                          <div className="text-lg font-semibold text-amber-600">6.2L</div>
                          <div className="text-xs text-muted-foreground">Pending</div>
                        </div>
                      </div>
                      <div className="text-center pt-2 border-t">
                        <div className="text-lg font-semibold">67.4%</div>
                        <div className="text-xs text-muted-foreground">National Approval Rate</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Map Tools */}
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Map Tools</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <MapPin className="h-4 w-4 mr-2" />
                        Measure Distance
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <Filter className="h-4 w-4 mr-2" />
                        Area Selection
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Export View
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* State Statistics Table */}
              <Card>
                <CardHeader>
                  <CardTitle>State-wise Performance</CardTitle>
                  <CardDescription>Detailed statistics for all states with FRA implementation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">State</th>
                          <th className="text-right p-2">Total Claims</th>
                          <th className="text-right p-2">Approved</th>
                          <th className="text-right p-2">Pending</th>
                          <th className="text-right p-2">Approval Rate</th>
                          <th className="text-center p-2">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stateData.map((state) => (
                          <tr key={state.name} className="border-b hover:bg-muted/50">
                            <td className="p-2 font-medium">{state.name}</td>
                            <td className="p-2 text-right">{state.totalClaims.toLocaleString()}</td>
                            <td className="p-2 text-right text-green-600">{state.approvedClaims.toLocaleString()}</td>
                            <td className="p-2 text-right text-amber-600">{state.pendingClaims.toLocaleString()}</td>
                            <td className="p-2 text-right">{state.approvalRate}%</td>
                            <td className="p-2 text-center">
                              <Badge
                                variant={
                                  state.approvalRate > 70 ? "default" : state.approvalRate > 60 ? "secondary" : "destructive"
                                }
                              >
                                {state.approvalRate > 70 ? "Excellent" : state.approvalRate > 60 ? "Good" : "Needs Attention"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>}
            {mapView === "local" && <LocalMap district="Bhopal" />}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Spatial Distribution</CardTitle>
                  <CardDescription>Claims density by geographic region</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Central India</span>
                      <Badge>45.2%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Eastern States</span>
                      <Badge>32.1%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Western Region</span>
                      <Badge>22.7%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Forest Cover Analysis</CardTitle>
                  <CardDescription>Claims vs forest density correlation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Dense Forest</span>
                      <span className="text-sm font-medium">67% claims</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Moderate Forest</span>
                      <span className="text-sm font-medium">28% claims</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Open Forest</span>
                      <span className="text-sm font-medium">5% claims</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Accessibility Index</CardTitle>
                  <CardDescription>Distance from roads and settlements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">High Access</span>
                      <span className="text-sm font-medium">34%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Medium Access</span>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Remote Areas</span>
                      <span className="text-sm font-medium">21%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Generate Map Reports</CardTitle>
                  <CardDescription>Create custom geospatial reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    State-wise Coverage Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    District Boundary Analysis
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Forest Parcel Inventory
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Asset Distribution Map
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Export Options</CardTitle>
                  <CardDescription>Download maps in various formats</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    High-Resolution PNG
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Vector PDF
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    GeoJSON Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Shapefile Package
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="tools" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Measurement Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Measure Distance
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Calculate Area
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Draw Polygon
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Analysis Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Buffer Analysis
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Overlay Analysis
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Proximity Search
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Data Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Import Shapefile
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Export Selection
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                    Coordinate Lookup
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
