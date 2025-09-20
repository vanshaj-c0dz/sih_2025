"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, CheckCircle, Brain, Download, Filter } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCard } from "@/components/stats-card"

export default function PolicyPage() {
  const [selectedRecommendation, setSelectedRecommendation] = useState<string | null>(null)

  const policyStats = {
    activeRecommendations: 12,
    implementedPolicies: 45,
    impactScore: 87,
    beneficiariesReached: 234567,
  }

  const aiRecommendations = [
    {
      id: "rec-001",
      title: "Irrigation Support Integration",
      priority: "high",
      confidence: 94,
      impact: "High",
      description:
        "67% of approved FRA holders in drought-prone areas are eligible for Jal Jeevan Mission support. Prioritize 15 districts for immediate intervention.",
      beneficiaries: 45000,
      estimatedCost: "₹12.5 Cr",
      timeline: "6 months",
      status: "pending_review",
      category: "Infrastructure",
    },
    {
      id: "rec-002",
      title: "Digital Infrastructure Expansion",
      priority: "medium",
      confidence: 89,
      impact: "Medium",
      description:
        "States with digital claim submission show 34% faster processing times. Recommend expanding digital infrastructure to 8 more states.",
      beneficiaries: 78000,
      estimatedCost: "₹8.2 Cr",
      timeline: "4 months",
      status: "under_review",
      category: "Technology",
    },
    {
      id: "rec-003",
      title: "Community Training Programs",
      priority: "medium",
      confidence: 82,
      impact: "Medium",
      description:
        "Villages with trained community facilitators show 45% higher claim success rates. Scale training programs to 200 additional villages.",
      beneficiaries: 25000,
      estimatedCost: "₹3.8 Cr",
      timeline: "8 months",
      status: "approved",
      category: "Capacity Building",
    },
    {
      id: "rec-004",
      title: "MGNREGA Integration Enhancement",
      priority: "low",
      confidence: 76,
      impact: "Low",
      description:
        "Strengthen linkages between FRA beneficiaries and MGNREGA employment opportunities in forest-adjacent areas.",
      beneficiaries: 15000,
      estimatedCost: "₹2.1 Cr",
      timeline: "12 months",
      status: "draft",
      category: "Employment",
    },
  ]

  const policyMetrics = [
    { name: "Claim Processing Efficiency", current: 78, target: 85, trend: "+12%" },
    { name: "Digital Adoption Rate", current: 65, target: 80, trend: "+23%" },
    { name: "Inter-scheme Integration", current: 42, target: 70, trend: "+8%" },
    { name: "Beneficiary Satisfaction", current: 89, target: 90, trend: "+5%" },
  ]

  const recentPolicies = [
    {
      id: "pol-001",
      title: "Revised CFR Guidelines 2024",
      status: "active",
      implementedDate: "2024-01-15",
      impact: "15% increase in CFR approvals",
      category: "Guidelines",
    },
    {
      id: "pol-002",
      title: "Digital Documentation Standards",
      status: "active",
      implementedDate: "2024-01-10",
      impact: "25% reduction in processing time",
      category: "Process",
    },
    {
      id: "pol-003",
      title: "Inter-departmental Coordination Protocol",
      status: "draft",
      implementedDate: "Pending",
      impact: "Expected 30% efficiency gain",
      category: "Coordination",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "pending_review":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
      case "under_review":
        return <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>
      case "draft":
        return <Badge className="bg-gray-100 text-gray-800">Draft</Badge>
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <DashboardLayout userRole="ministry" userName="Ministry Official">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Policy Decision Support System</h1>
            <p className="text-muted-foreground">AI-powered policy recommendations and impact analysis</p>
          </div>
          
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Active Recommendations"
            value={policyStats.activeRecommendations.toString()}
            change="+3"
            changeType="positive"
            icon={Brain}
          />
          <StatsCard
            title="Implemented Policies"
            value={policyStats.implementedPolicies.toString()}
            change="+8"
            changeType="positive"
            icon={CheckCircle}
          />
          <StatsCard
            title="Policy Impact Score"
            value={`${policyStats.impactScore}%`}
            change="+5.2%"
            changeType="positive"
            icon={TrendingUp}
          />
          <StatsCard
            title="Beneficiaries Reached"
            value={policyStats.beneficiariesReached.toLocaleString()}
            change="+12.3%"
            changeType="positive"
            icon={Users}
          />
        </div>

        {/* Main Content */}
        <Tabs defaultValue="recommendations" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
            <TabsTrigger value="metrics">Policy Metrics</TabsTrigger>
            <TabsTrigger value="policies">Active Policies</TabsTrigger>
            <TabsTrigger value="analytics">Impact Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {aiRecommendations.map((rec) => (
                <Card key={rec.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-lg">{rec.title}</CardTitle>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(rec.status)}
                          <Badge variant="outline">{rec.category}</Badge>
                          <span className={`text-sm font-medium ${getPriorityColor(rec.priority)}`}>
                            {rec.priority} priority
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Confidence</div>
                        <div className="text-lg font-bold text-green-600">{rec.confidence}%</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{rec.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Beneficiaries:</span> {rec.beneficiaries.toLocaleString()}
                      </div>
                      <div>
                        <span className="font-medium">Est. Cost:</span> {rec.estimatedCost}
                      </div>
                      <div>
                        <span className="font-medium">Timeline:</span> {rec.timeline}
                      </div>
                      <div>
                        <span className="font-medium">Impact:</span> {rec.impact}
                      </div>
                    </div>
                    
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Policy Performance Metrics</CardTitle>
                  <CardDescription>Track progress towards policy objectives</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {policyMetrics.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-green-600">{metric.trend}</span>
                          <span className="text-sm text-muted-foreground">
                            {metric.current}% / {metric.target}%
                          </span>
                        </div>
                      </div>
                      <Progress value={metric.current} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Implementation Timeline</CardTitle>
                  <CardDescription>Upcoming policy milestones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { milestone: "Digital Infrastructure Phase 2", date: "Feb 2024", status: "upcoming" },
                      { milestone: "Training Program Rollout", date: "Mar 2024", status: "upcoming" },
                      { milestone: "MGNREGA Integration", date: "Apr 2024", status: "planned" },
                      { milestone: "Policy Review Cycle", date: "Jun 2024", status: "planned" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{item.milestone}</p>
                          <p className="text-xs text-muted-foreground">{item.date}</p>
                        </div>
                        <Badge variant={item.status === "upcoming" ? "default" : "secondary"}>{item.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="policies" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Active Policy Initiatives</CardTitle>
                <CardDescription>Currently implemented and draft policies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPolicies.map((policy) => (
                    <div key={policy.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold">{policy.title}</h3>
                            {getStatusBadge(policy.status)}
                            <Badge variant="outline">{policy.category}</Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div>
                              <span className="font-medium">Implemented:</span> {policy.implementedDate}
                            </div>
                            <div>
                              <span className="font-medium">Impact:</span> {policy.impact}
                            </div>
                          </div>
                        </div>
                        
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Policy Impact Analysis</CardTitle>
                  <CardDescription>Quantitative assessment of policy effectiveness</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { policy: "Digital Documentation", impact: "+25%", metric: "Processing Speed" },
                      { policy: "CFR Guidelines 2024", impact: "+15%", metric: "Approval Rate" },
                      { policy: "Training Programs", impact: "+45%", metric: "Success Rate" },
                      { policy: "Inter-dept Coordination", impact: "+30%", metric: "Efficiency" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{item.policy}</p>
                          <p className="text-xs text-muted-foreground">{item.metric}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-green-600">{item.impact}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Predictive Insights</CardTitle>
                  <CardDescription>AI-powered forecasting and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                      <h4 className="font-semibold text-blue-900">Trend Alert</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        Claim submission rates are projected to increase by 18% in Q2 2024. Consider scaling
                        verification capacity.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                      <h4 className="font-semibold text-green-900">Success Prediction</h4>
                      <p className="text-sm text-green-700 mt-1">
                        Current policy trajectory suggests 92% target achievement by year-end. Maintain current
                        implementation pace.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg bg-amber-50 border-amber-200">
                      <h4 className="font-semibold text-amber-900">Resource Alert</h4>
                      <p className="text-sm text-amber-700 mt-1">
                        Budget utilization at 67%. Consider accelerating approved initiatives to optimize resource
                        allocation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
