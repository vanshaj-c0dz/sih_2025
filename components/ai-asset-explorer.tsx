"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Satellite,
  Brain,
  Home,
  TreePine,
  Droplets,
  Mountain,
  Zap,
  TrendingUp,
  Download,
  RefreshCw,
} from "lucide-react"

interface DetectedAsset {
  id: string
  type: "homestead" | "pond" | "farm" | "grazing" | "forest" | "water_body"
  confidence: number
  area: number
  coordinates: { lat: number; lng: number }
  lastDetected: string
  changeStatus: "new" | "expanded" | "reduced" | "unchanged"
}

const mockAssets: DetectedAsset[] = [
  {
    id: "asset_001",
    type: "homestead",
    confidence: 94.2,
    area: 0.15,
    coordinates: { lat: 23.2599, lng: 77.4126 },
    lastDetected: "2024-01-15",
    changeStatus: "unchanged",
  },
  {
    id: "asset_002",
    type: "pond",
    confidence: 89.7,
    area: 0.08,
    coordinates: { lat: 23.2601, lng: 77.4128 },
    lastDetected: "2024-01-15",
    changeStatus: "expanded",
  },
  {
    id: "asset_003",
    type: "farm",
    confidence: 92.1,
    area: 1.2,
    coordinates: { lat: 23.2595, lng: 77.413 },
    lastDetected: "2024-01-15",
    changeStatus: "new",
  },
]

export function AIAssetExplorer() {
  const [selectedAsset, setSelectedAsset] = useState<DetectedAsset | null>(null)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [confidenceThreshold, setConfidenceThreshold] = useState([85])
  const [selectedDate, setSelectedDate] = useState("2024-01-15")

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "homestead":
        return <Home className="h-4 w-4" />
      case "pond":
      case "water_body":
        return <Droplets className="h-4 w-4" />
      case "farm":
        return <Mountain className="h-4 w-4" />
      case "grazing":
        return <TreePine className="h-4 w-4" />
      case "forest":
        return <TreePine className="h-4 w-4" />
      default:
        return <Satellite className="h-4 w-4" />
    }
  }

  const getAssetColor = (type: string) => {
    switch (type) {
      case "homestead":
        return "bg-blue-100 text-blue-800"
      case "pond":
      case "water_body":
        return "bg-cyan-100 text-cyan-800"
      case "farm":
        return "bg-green-100 text-green-800"
      case "grazing":
        return "bg-amber-100 text-amber-800"
      case "forest":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getChangeStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-green-100 text-green-800 border-green-200"
      case "expanded":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "reduced":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "unchanged":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const runAIAnalysis = async () => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)

    // Simulate AI processing
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const filteredAssets = mockAssets.filter((asset) => asset.confidence >= confidenceThreshold[0])

  return (
    <div className="space-y-6">
      {/* AI Analysis Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Satellite Analysis
          </CardTitle>
          <CardDescription>
            Automated detection and monitoring of assets using machine learning on satellite imagery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-sm font-medium">Analysis Date</label>
              <Select value={selectedDate} onValueChange={setSelectedDate}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024-01-15">January 15, 2024</SelectItem>
                  <SelectItem value="2024-01-01">January 1, 2024</SelectItem>
                  <SelectItem value="2023-12-15">December 15, 2023</SelectItem>
                  <SelectItem value="2023-12-01">December 1, 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Confidence Threshold: {confidenceThreshold[0]}%</label>
              <Slider
                value={confidenceThreshold}
                onValueChange={setConfidenceThreshold}
                max={100}
                min={50}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Region</label>
              <Select defaultValue="bhopal">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bhopal">Bhopal District</SelectItem>
                  <SelectItem value="berasia">Berasia Block</SelectItem>
                  <SelectItem value="khajuri">Khajuri Kalan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={runAIAnalysis} disabled={isAnalyzing} className="w-full">
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Run AI Analysis
                </>
              )}
            </Button>
          </div>

          {isAnalyzing && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Processing satellite imagery...</span>
                <span>{analysisProgress}%</span>
              </div>
              <Progress value={analysisProgress} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="detected" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="detected">Detected Assets</TabsTrigger>
          <TabsTrigger value="changes">Change Detection</TabsTrigger>
          <TabsTrigger value="satellite">Satellite View</TabsTrigger>
          <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="detected" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Asset List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Detected Assets ({filteredAssets.length})</h3>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export Results
                </Button>
              </div>

              <div className="space-y-3">
                {filteredAssets.map((asset) => (
                  <Card
                    key={asset.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedAsset?.id === asset.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedAsset(asset)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${getAssetColor(asset.type)}`}>
                            {getAssetIcon(asset.type)}
                          </div>
                          <div>
                            <h4 className="font-medium capitalize">{asset.type.replace("_", " ")}</h4>
                            <p className="text-sm text-muted-foreground">
                              {asset.area} acres • {asset.confidence}% confidence
                            </p>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge className={getChangeStatusColor(asset.changeStatus)}>{asset.changeStatus}</Badge>
                          <p className="text-xs text-muted-foreground">{asset.lastDetected}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Asset Details */}
            <div>
              {selectedAsset ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {getAssetIcon(selectedAsset.type)}
                      Asset Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Type</label>
                        <p className="capitalize">{selectedAsset.type.replace("_", " ")}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Area</label>
                        <p>{selectedAsset.area} acres</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">AI Confidence</label>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedAsset.confidence} className="flex-1 h-2" />
                          <span className="text-sm font-medium">{selectedAsset.confidence}%</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Coordinates</label>
                        <p className="text-sm font-mono">
                          {selectedAsset.coordinates.lat}°N, {selectedAsset.coordinates.lng}°E
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Change Status</label>
                        <Badge className={getChangeStatusColor(selectedAsset.changeStatus)}>
                          {selectedAsset.changeStatus}
                        </Badge>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Last Detection</label>
                        <p>{selectedAsset.lastDetected}</p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <Button size="sm" className="w-full">
                        View on Map
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Download Report
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Flag for Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Satellite className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select an asset to view details</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="changes" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { type: "New Assets", count: 23, color: "text-green-600", icon: TrendingUp },
              { type: "Expanded", count: 15, color: "text-blue-600", icon: TrendingUp },
              { type: "Reduced", count: 8, color: "text-amber-600", icon: TrendingUp },
              { type: "Unchanged", count: 156, color: "text-gray-600", icon: TrendingUp },
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{item.type}</p>
                      <p className={`text-2xl font-bold ${item.color}`}>{item.count}</p>
                    </div>
                    <item.icon className={`h-6 w-6 ${item.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Change Detection Timeline</CardTitle>
              <CardDescription>Asset changes detected over time using satellite imagery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "2024-01-15", changes: "3 new ponds detected in Khajuri Kalan", type: "new" },
                  { date: "2024-01-01", changes: "Homestead expansion in Berasia village", type: "expanded" },
                  { date: "2023-12-15", changes: "Farm area reduction due to seasonal changes", type: "reduced" },
                  { date: "2023-12-01", changes: "2 new grazing areas identified", type: "new" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.changes}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                    <Badge className={getChangeStatusColor(item.type)}>{item.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="satellite" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Satellite Imagery Viewer</CardTitle>
              <CardDescription>High-resolution satellite imagery with AI-detected asset overlays</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative h-96 bg-gradient-to-br from-green-200 to-blue-200 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Satellite className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium">Satellite Imagery Viewer</p>
                    <p className="text-muted-foreground">High-resolution imagery with AI asset detection overlays</p>
                    <Button className="mt-4">Load Satellite View</Button>
                  </div>
                </div>

                {/* Overlay Controls */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 space-y-2">
                  <h4 className="text-sm font-medium">Overlay Layers</h4>
                  {[
                    { label: "AI Detections", checked: true },
                    { label: "Confidence Zones", checked: false },
                    { label: "Change Areas", checked: true },
                    { label: "Grid Reference", checked: false },
                  ].map((layer, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Checkbox id={`layer-${index}`} defaultChecked={layer.checked} />
                      <label htmlFor={`layer-${index}`} className="text-xs">
                        {layer.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Model Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Overall Accuracy</span>
                      <span>94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Homestead Detection</span>
                      <span>96.8%</span>
                    </div>
                    <Progress value={96.8} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Water Body Detection</span>
                      <span>91.5%</span>
                    </div>
                    <Progress value={91.5} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Farm Area Detection</span>
                      <span>89.3%</span>
                    </div>
                    <Progress value={89.3} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Processing Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">2,847</div>
                    <div className="text-sm text-muted-foreground">Images Processed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">1,234</div>
                    <div className="text-sm text-muted-foreground">Assets Detected</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">156</div>
                    <div className="text-sm text-muted-foreground">Changes Identified</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">98.7%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
