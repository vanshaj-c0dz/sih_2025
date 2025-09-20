"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Brain, Target, TrendingUp, AlertTriangle, CheckCircle, MapPin, Users, Download, Filter } from "lucide-react"

interface PolicyRecommendation {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  impact: number
  beneficiaries: number
  schemes: string[]
  region: string
  confidence: number
  implementation: {
    timeline: string
    budget: string
    departments: string[]
  }
}

const mockRecommendations: PolicyRecommendation[] = [
  {
    id: "rec_001",
    title: "Irrigation Infrastructure for FRA Beneficiaries",
    description:
      "67% of approved FRA holders in drought-prone areas are eligible for Jal Jeevan Mission support. Prioritize 15 districts for immediate intervention.",
    priority: "high",
    impact: 89,
    beneficiaries: 45678,
    schemes: ["Jal Jeevan Mission", "PMKSY", "MGNREGA"],
    region: "Central India",
    confidence: 94.2,
    implementation: {
      timeline: "6-12 months",
      budget: "₹125 crores",
      departments: ["Water Resources", "Rural Development", "Tribal Affairs"],
    },
  },
  {
    id: "rec_002",
    title: "Digital Literacy and Financial Inclusion",
    description:
      "78% of FRA beneficiaries lack access to digital banking. Implement targeted financial inclusion programs in 23 districts.",
    priority: "medium",
    impact: 76,
    beneficiaries: 89234,
    schemes: ["PM Jan Dhan Yojana", "Digital India", "PMKISAN"],
    region: "Eastern States",
    confidence: 87.5,
    implementation: {
      timeline: "12-18 months",
      budget: "₹89 crores",
      departments: ["Financial Services", "Electronics & IT", "Tribal Affairs"],
    },
  },
  {
    id: "rec_003",
    title: "Sustainable Livelihood Enhancement",
    description:
      "Integrate forest-based livelihood opportunities with existing skill development programs for 34,000 FRA households.",
    priority: "high",
    impact: 82,
    beneficiaries: 34567,
    schemes: ["PMKVY", "NRLM", "Van Dhan Yojana"],
    region: "Tribal Areas",
    confidence: 91.8,
    implementation: {
      timeline: "18-24 months",
      budget: "₹156 crores",
      departments: ["Skill Development", "Tribal Affairs", "Forest"],
    },
  },
]

interface SchemeEligibility {
  scheme: string
  eligibleBeneficiaries: number
  coverage: number
  priority: "high" | "medium" | "low"
  description: string
}

const schemeEligibility: SchemeEligibility[] = [
  {
    scheme: "PM-KISAN",
    eligibleBeneficiaries: 234567,
    coverage: 82,
    priority: "high",
    description: "Direct income support for small and marginal farmers",
  },
  {
    scheme: "Jal Jeevan Mission",
    eligibleBeneficiaries: 156789,
    coverage: 67,
    priority: "high",
    description: "Functional household tap connections for rural areas",
  },
  {
    scheme: "MGNREGA",
    eligibleBeneficiaries: 345678,
    coverage: 91,
    priority: "medium",
    description: "Employment guarantee scheme for rural households",
  },
  {
    scheme: "PMAY-G",
    eligibleBeneficiaries: 89012,
    coverage: 45,
    priority: "medium",
    description: "Housing for all in rural areas",
  },
  {
    scheme: "Van Dhan Yojana",
    eligibleBeneficiaries: 67890,
    coverage: 34,
    priority: "high",
    description: "Value addition to forest produce",
  },
]

export function DecisionSupportSystem() {
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedScheme, setSelectedScheme] = useState("all")
  const [selectedRecommendation, setSelectedRecommendation] = useState<PolicyRecommendation | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-amber-100 text-amber-800 border-amber-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <Target className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* DSS Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI-Powered Decision Support System
          </CardTitle>
          <CardDescription>
            Intelligent policy recommendations and scheme layering analysis for FRA implementation
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Analysis Region</Label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All India</SelectItem>
                  <SelectItem value="central">Central India</SelectItem>
                  <SelectItem value="eastern">Eastern States</SelectItem>
                  <SelectItem value="tribal">Tribal Areas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Focus Scheme</Label>
              <Select value={selectedScheme} onValueChange={setSelectedScheme}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Schemes</SelectItem>
                  <SelectItem value="pmkisan">PM-KISAN</SelectItem>
                  <SelectItem value="jjm">Jal Jeevan Mission</SelectItem>
                  <SelectItem value="mgnrega">MGNREGA</SelectItem>
                  <SelectItem value="vandhan">Van Dhan Yojana</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Beneficiary Count</Label>
              <Input placeholder="Enter minimum beneficiaries" type="number" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="recommendations" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="schemes">Scheme Layering</TabsTrigger>
          <TabsTrigger value="analytics">Impact Analytics</TabsTrigger>
          <TabsTrigger value="reports">Policy Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recommendations List */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Policy Recommendations</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {mockRecommendations.map((rec) => (
                  <Card
                    key={rec.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRecommendation?.id === rec.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedRecommendation(rec)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{rec.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                          </div>
                          <Badge className={getPriorityColor(rec.priority)}>
                            {getPriorityIcon(rec.priority)}
                            <span className="ml-1 capitalize">{rec.priority}</span>
                          </Badge>
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Impact Score:</span>
                            <div className="flex items-center gap-2 mt-1">
                              <Progress value={rec.impact} className="flex-1 h-2" />
                              <span className="font-medium">{rec.impact}%</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Beneficiaries:</span>
                            <p className="font-medium">{rec.beneficiaries.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">AI Confidence:</span>
                            <p className="font-medium">{rec.confidence}%</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {rec.schemes.map((scheme, index) => (
                            <Badge key={index} variant="outline">
                              {scheme}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recommendation Details */}
            <div>
              {selectedRecommendation ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Implementation Plan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium">Timeline</label>
                        <p>{selectedRecommendation.implementation.timeline}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Estimated Budget</label>
                        <p className="text-lg font-semibold text-primary">
                          {selectedRecommendation.implementation.budget}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Target Region</label>
                        <p className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {selectedRecommendation.region}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Beneficiaries</label>
                        <p className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {selectedRecommendation.beneficiaries.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Implementing Departments</label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedRecommendation.implementation.departments.map((dept, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {dept}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t">
                      <Button size="sm" className="w-full">
                        Generate Action Plan
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Download Report
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Share with Team
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select a recommendation to view implementation details</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="schemes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheme Layering Analysis</CardTitle>
              <CardDescription>
                Identify eligible beneficiaries across multiple government schemes for maximum impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {schemeEligibility.map((scheme, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{scheme.scheme}</h4>
                        <p className="text-sm text-muted-foreground">{scheme.description}</p>
                      </div>
                      <Badge className={getPriorityColor(scheme.priority)}>{scheme.priority} priority</Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Eligible Beneficiaries:</span>
                        <p className="font-medium">{scheme.eligibleBeneficiaries.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Current Coverage:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress value={scheme.coverage} className="flex-1 h-2" />
                          <span className="font-medium">{scheme.coverage}%</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Total Recommendations", value: "23", icon: Brain, color: "text-blue-600" },
              { title: "High Priority", value: "8", icon: AlertTriangle, color: "text-red-600" },
              { title: "Potential Beneficiaries", value: "2.3M", icon: Users, color: "text-green-600" },
              { title: "Estimated Impact", value: "₹450Cr", icon: TrendingUp, color: "text-purple-600" },
            ].map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Implementation Readiness</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Policy Framework</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Budget Allocation</span>
                      <span>72%</span>
                    </div>
                    <Progress value={72} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Institutional Capacity</span>
                      <span>68%</span>
                    </div>
                    <Progress value={68} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Technology Infrastructure</span>
                      <span>91%</span>
                    </div>
                    <Progress value={91} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Regional Impact Potential</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { region: "Central India", impact: 89, beneficiaries: "456K" },
                    { region: "Eastern States", impact: 76, beneficiaries: "892K" },
                    { region: "Tribal Areas", impact: 82, beneficiaries: "345K" },
                    { region: "Western Region", impact: 71, beneficiaries: "234K" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{item.region}</p>
                        <p className="text-sm text-muted-foreground">{item.beneficiaries} beneficiaries</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{item.impact}% impact</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Generate Policy Reports</CardTitle>
                <CardDescription>Create comprehensive policy analysis reports</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Scheme Convergence Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Regional Implementation Strategy
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Budget Impact Assessment
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Beneficiary Overlap Analysis
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>AI Model Insights</CardTitle>
                <CardDescription>Understanding the decision-making process</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Model Accuracy</span>
                    <Badge variant="default">94.2%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Data Sources</span>
                    <span className="text-sm font-medium">23 integrated</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Last Training</span>
                    <span className="text-sm font-medium">2024-01-10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Predictions Made</span>
                    <span className="text-sm font-medium">15,678</span>
                  </div>
                </div>

                <Button size="sm" className="w-full mt-4">
                  View Model Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
