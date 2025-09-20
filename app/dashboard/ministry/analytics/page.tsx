"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Users, FileText, Map, Target } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useEffect } from "react"

export default function MinistryAnalytics() {
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "ministry")) {
      window.location.href = "/"
    }
  }, [user, isLoading])

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <DashboardLayout userRole={user.role} userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">National Analytics</h1>
          <p className="text-muted-foreground">Comprehensive insights into FRA implementation across India</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="states">State-wise</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Claims</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2,45,678</div>
                  <p className="text-xs text-muted-foreground">+12.5% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Approved Claims</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,89,234</div>
                  <p className="text-xs text-muted-foreground">77.1% approval rate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Beneficiaries</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4,56,789</div>
                  <p className="text-xs text-muted-foreground">Across 28 states</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Forest Area</CardTitle>
                  <Map className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12.4M</div>
                  <p className="text-xs text-muted-foreground">Hectares under FRA</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Claims Processing Timeline</CardTitle>
                  <CardDescription>Average processing time by stage</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Initial Review</span>
                      <span className="text-sm font-medium">15 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Field Verification</span>
                      <span className="text-sm font-medium">45 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Final Approval</span>
                      <span className="text-sm font-medium">30 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing States</CardTitle>
                  <CardDescription>By approval rate and processing speed</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Madhya Pradesh</span>
                      <span className="text-sm font-medium">89.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Chhattisgarh</span>
                      <span className="text-sm font-medium">85.7%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Odisha</span>
                      <span className="text-sm font-medium">82.4%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="states" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>State-wise Performance</CardTitle>
                <CardDescription>Detailed breakdown by state</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { state: "Madhya Pradesh", claims: 45678, approved: 40789, rate: 89.2 },
                    { state: "Chhattisgarh", claims: 38945, approved: 33401, rate: 85.7 },
                    { state: "Odisha", claims: 32156, approved: 26512, rate: 82.4 },
                    { state: "Jharkhand", claims: 28934, approved: 22456, rate: 77.6 },
                    { state: "Maharashtra", claims: 25678, approved: 19234, rate: 74.9 },
                  ].map((item) => (
                    <div key={item.state} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{item.state}</h3>
                        <p className="text-sm text-muted-foreground">{item.claims.toLocaleString()} total claims</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{item.approved.toLocaleString()} approved</p>
                        <p className="text-sm text-muted-foreground">{item.rate}% rate</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
                <CardDescription>Claims submission and approval trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  <BarChart3 className="h-8 w-8 mr-2" />
                  Interactive chart would be displayed here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">92.3%</div>
                    <p className="text-sm text-muted-foreground">System Uptime</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">68 days</div>
                    <p className="text-sm text-muted-foreground">Avg. Processing Time</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">4.2/5</div>
                    <p className="text-sm text-muted-foreground">User Satisfaction</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
