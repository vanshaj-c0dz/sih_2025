"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, FileText, MapPin, Users, CheckCircle, Clock, AlertTriangle, Plus } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCard } from "@/components/stats-card"
import { UploadClaimForm } from "@/components/upload-claim-form"
import { ClaimTracker } from "@/components/claim-tracker"

export default function NGODashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const ngoStats = {
    claimsSubmitted: 456,
    claimsApproved: 289,
    claimsPending: 134,
    claimsRejected: 33,
    assignedVillages: 12,
    activeBeneficiaries: 1247,
  }

  const recentSubmissions = [
    {
      id: "FRA/MP/BPL/2024/001240",
      claimant: "Lakshmi Bai",
      village: "Khajuri Kalan",
      status: "under_review",
      submitted: "2024-01-16",
    },
    {
      id: "FRA/MP/BPL/2024/001239",
      claimant: "Govind Prasad",
      village: "Berasia",
      status: "approved",
      submitted: "2024-01-15",
    },
    {
      id: "FRA/MP/BPL/2024/001238",
      claimant: "Kamala Devi",
      village: "Phanda",
      status: "pending_docs",
      submitted: "2024-01-14",
    },
  ]

  return (
    <DashboardLayout userRole="ngo" userName="NGO Field Officer">
      <div className="space-y-6 animate-fade-in-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Field Operations</h1>
            <p className="text-muted-foreground">Manage claims and support forest rights beneficiaries</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Claim
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Upload
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Claims Submitted"
            value={ngoStats.claimsSubmitted.toString()}
            change="+23.1%"
            changeType="positive"
            icon={FileText}
          />
          <StatsCard
            title="Approved Claims"
            value={ngoStats.claimsApproved.toString()}
            change="+15.7%"
            changeType="positive"
            icon={CheckCircle}
          />
          <StatsCard
            title="Pending Review"
            value={ngoStats.claimsPending.toString()}
            change="+8.3%"
            changeType="positive"
            icon={Clock}
          />
          <StatsCard
            title="Active Beneficiaries"
            value={ngoStats.activeBeneficiaries.toLocaleString()}
            change="+12.4%"
            changeType="positive"
            icon={Users}
          />
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="submit">Submit Claims</TabsTrigger>
            <TabsTrigger value="track">Track Claims</TabsTrigger>
            <TabsTrigger value="villages">My Villages</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Submissions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Submissions</CardTitle>
                  <CardDescription>Latest claims submitted by your organization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSubmissions.map((claim) => (
                      <div key={claim.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{claim.claimant}</p>
                          <p className="text-xs text-muted-foreground">
                            {claim.village} • {claim.id}
                          </p>
                        </div>
                        <Badge
                          variant={
                            claim.status === "approved"
                              ? "default"
                              : claim.status === "under_review"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {claim.status.replace("_", " ")}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Summary</CardTitle>
                  <CardDescription>Your organization's impact metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Success Rate</span>
                      <Badge variant="default">89.2%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Avg Processing Time</span>
                      <span className="text-sm font-medium">32 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Villages Covered</span>
                      <span className="text-sm font-medium">{ngoStats.assignedVillages}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Documents Uploaded</span>
                      <span className="text-sm font-medium">1,234</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alerts and Tasks */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Action Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Missing Documents</p>
                      <p className="text-xs text-muted-foreground">3 claims require additional documentation</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                    <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Scheduled Field Visit</p>
                      <p className="text-xs text-muted-foreground">Khajuri Kalan village - Tomorrow 10:00 AM</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Submit New Claim</CardTitle>
                <CardDescription>Upload documents and submit forest rights claims</CardDescription>
              </CardHeader>
              <CardContent>
                <UploadClaimForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="track" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Track Claims Status</CardTitle>
                <CardDescription>Monitor the progress of submitted claims</CardDescription>
              </CardHeader>
              <CardContent>
                <ClaimTracker claims={recentSubmissions} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="villages" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Khajuri Kalan", households: 89, claims: 45, approved: 37 },
                { name: "Berasia", households: 156, claims: 67, approved: 55 },
                { name: "Phanda", households: 67, claims: 23, approved: 20 },
                { name: "Sehore", households: 234, claims: 89, approved: 74 },
              ].map((village, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {village.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Households:</span>
                        <span className="font-medium">{village.households}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Claims Submitted:</span>
                        <span className="font-medium">{village.claims}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Approved:</span>
                        <span className="font-medium text-green-600">{village.approved}</span>
                      </div>
                      <Button size="sm" className="w-full mt-3">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
