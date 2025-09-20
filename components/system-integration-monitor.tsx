"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, AlertTriangle, XCircle, RefreshCw, Settings, Activity, Database, Globe } from "lucide-react"

interface Integration {
  id: string
  name: string
  type: "database" | "api" | "service" | "external"
  status: "connected" | "disconnected" | "error" | "maintenance"
  lastSync: string
  health: number
  description: string
  endpoint?: string
  version?: string
}

const integrations: Integration[] = [
  {
    id: "supabase",
    name: "Supabase Database",
    type: "database",
    status: "connected",
    lastSync: "2024-01-15 14:30:00",
    health: 98.5,
    description: "Primary database for claims and user data",
    version: "v2.45.1",
  },
  {
    id: "gis_api",
    name: "GIS Mapping Service",
    type: "api",
    status: "connected",
    lastSync: "2024-01-15 14:25:00",
    health: 95.2,
    description: "Geospatial data and mapping services",
    endpoint: "https://gis.fra.gov.in/api/v1",
  },
  {
    id: "ai_service",
    name: "AI Processing Engine",
    type: "service",
    status: "connected",
    lastSync: "2024-01-15 14:20:00",
    health: 92.8,
    description: "Machine learning and OCR processing",
    version: "v3.2.1",
  },
  {
    id: "payment_gateway",
    name: "Payment Gateway",
    type: "external",
    status: "maintenance",
    lastSync: "2024-01-15 12:00:00",
    health: 85.0,
    description: "Government payment processing system",
    endpoint: "https://payments.gov.in/api",
  },
  {
    id: "sms_service",
    name: "SMS Notification Service",
    type: "external",
    status: "connected",
    lastSync: "2024-01-15 14:28:00",
    health: 97.1,
    description: "SMS notifications for beneficiaries",
    endpoint: "https://sms.nic.in/api/v2",
  },
  {
    id: "document_storage",
    name: "Document Storage",
    type: "service",
    status: "error",
    lastSync: "2024-01-15 13:45:00",
    health: 78.3,
    description: "Cloud storage for claim documents",
    version: "v1.8.2",
  },
]

export function SystemIntegrationMonitor() {
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "maintenance":
        return <AlertTriangle className="h-4 w-4 text-amber-600" />
      case "error":
      case "disconnected":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800 border-green-200"
      case "maintenance":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "error":
      case "disconnected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "database":
        return <Database className="h-4 w-4" />
      case "api":
        return <Globe className="h-4 w-4" />
      case "service":
        return <Activity className="h-4 w-4" />
      case "external":
        return <Settings className="h-4 w-4" />
      default:
        return <Settings className="h-4 w-4" />
    }
  }

  const refreshIntegrations = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRefreshing(false)
  }

  const connectedCount = integrations.filter((i) => i.status === "connected").length
  const errorCount = integrations.filter((i) => i.status === "error" || i.status === "disconnected").length
  const maintenanceCount = integrations.filter((i) => i.status === "maintenance").length

  return (
    <div className="space-y-6">
      {/* Integration Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              System Integrations
            </span>
            <Button variant="outline" size="sm" onClick={refreshIntegrations} disabled={isRefreshing}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </CardTitle>
          <CardDescription>Monitor and manage external system integrations and APIs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{connectedCount}</div>
              <div className="text-sm text-muted-foreground">Connected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{errorCount}</div>
              <div className="text-sm text-muted-foreground">Errors</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">{maintenanceCount}</div>
              <div className="text-sm text-muted-foreground">Maintenance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{integrations.length}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Integration Status</TabsTrigger>
          <TabsTrigger value="logs">Activity Logs</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Integration List */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold">Active Integrations</h3>
              <div className="space-y-3">
                {integrations.map((integration) => (
                  <Card
                    key={integration.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedIntegration?.id === integration.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedIntegration(integration)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-muted rounded-lg">{getTypeIcon(integration.type)}</div>
                          <div>
                            <h4 className="font-medium">{integration.name}</h4>
                            <p className="text-sm text-muted-foreground">{integration.description}</p>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge className={getStatusColor(integration.status)}>
                            {getStatusIcon(integration.status)}
                            <span className="ml-1 capitalize">{integration.status}</span>
                          </Badge>
                          <p className="text-xs text-muted-foreground">Health: {integration.health}%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Integration Details */}
            <div>
              {selectedIntegration ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {getTypeIcon(selectedIntegration.type)}
                      Integration Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Name</label>
                        <p>{selectedIntegration.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Type</label>
                        <p className="capitalize">{selectedIntegration.type}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Status</label>
                        <Badge className={getStatusColor(selectedIntegration.status)}>
                          {selectedIntegration.status}
                        </Badge>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Health Score</label>
                        <div className="flex items-center gap-2">
                          <Progress value={selectedIntegration.health} className="flex-1 h-2" />
                          <span className="text-sm font-medium">{selectedIntegration.health}%</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Last Sync</label>
                        <p className="text-sm">{selectedIntegration.lastSync}</p>
                      </div>
                      {selectedIntegration.endpoint && (
                        <div>
                          <label className="text-sm font-medium">Endpoint</label>
                          <p className="text-sm font-mono break-all">{selectedIntegration.endpoint}</p>
                        </div>
                      )}
                      {selectedIntegration.version && (
                        <div>
                          <label className="text-sm font-medium">Version</label>
                          <p className="text-sm">{selectedIntegration.version}</p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <Button size="sm" className="w-full">
                        Test Connection
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        View Logs
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Configure
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select an integration to view details</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Integration Activity Logs</CardTitle>
              <CardDescription>Recent integration events and system communications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  {
                    time: "2024-01-15 14:30:00",
                    integration: "Supabase Database",
                    event: "Connection established",
                    status: "success",
                  },
                  {
                    time: "2024-01-15 14:25:00",
                    integration: "GIS Mapping Service",
                    event: "Data sync completed",
                    status: "success",
                  },
                  {
                    time: "2024-01-15 14:20:00",
                    integration: "AI Processing Engine",
                    event: "Model update deployed",
                    status: "success",
                  },
                  {
                    time: "2024-01-15 13:45:00",
                    integration: "Document Storage",
                    event: "Connection timeout",
                    status: "error",
                  },
                  {
                    time: "2024-01-15 12:00:00",
                    integration: "Payment Gateway",
                    event: "Maintenance mode activated",
                    status: "warning",
                  },
                ].map((log, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        log.status === "success"
                          ? "bg-green-500"
                          : log.status === "error"
                            ? "bg-red-500"
                            : "bg-amber-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{log.event}</p>
                      <p className="text-xs text-muted-foreground">
                        {log.integration} • {log.time}
                      </p>
                    </div>
                    <Badge
                      variant={
                        log.status === "success" ? "default" : log.status === "error" ? "destructive" : "secondary"
                      }
                    >
                      {log.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Integration Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Add New Integration
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  API Key Management
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Webhook Configuration
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Sync Schedules
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monitoring Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Alert Thresholds
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Notification Rules
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Health Check Intervals
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Retry Policies
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
