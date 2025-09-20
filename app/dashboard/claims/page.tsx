"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Search, Filter, Download, Eye, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCard } from "@/components/stats-card"

export default function ClaimsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const claimsStats = {
    total: 15847,
    pending: 2341,
    approved: 11256,
    rejected: 1250,
    underReview: 1000,
  }

  const allClaims = [
    {
      id: "FRA/MP/BPL/2024/001241",
      claimant: "Ramesh Kumar",
      village: "Khajuri Kalan",
      district: "Bhopal",
      state: "Madhya Pradesh",
      type: "IFR",
      area: "2.5 hectares",
      status: "pending",
      submitted: "2024-01-16",
      lastUpdated: "2024-01-16",
      priority: "high",
    },
    {
      id: "FRA/MP/BPL/2024/001240",
      claimant: "Sunita Devi",
      village: "Berasia",
      district: "Bhopal",
      state: "Madhya Pradesh",
      type: "CFR",
      area: "1.8 hectares",
      status: "approved",
      submitted: "2024-01-15",
      lastUpdated: "2024-01-18",
      priority: "medium",
    },
    {
      id: "FRA/MP/BPL/2024/001239",
      claimant: "Mohan Singh",
      village: "Phanda",
      district: "Bhopal",
      state: "Madhya Pradesh",
      type: "CR",
      area: "3.2 hectares",
      status: "under_review",
      submitted: "2024-01-14",
      lastUpdated: "2024-01-17",
      priority: "low",
    },
    {
      id: "FRA/KA/BLR/2024/000567",
      claimant: "Lakshmi Bai",
      village: "Devanahalli",
      district: "Bangalore Rural",
      state: "Karnataka",
      type: "IFR",
      area: "1.2 hectares",
      status: "rejected",
      submitted: "2024-01-10",
      lastUpdated: "2024-01-15",
      priority: "medium",
    },
  ]

  const filteredClaims = allClaims.filter((claim) => {
    const matchesSearch =
      searchTerm === "" ||
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.claimant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.village.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || claim.status === statusFilter
    const matchesType = typeFilter === "all" || claim.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "under_review":
        return <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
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
            <h1 className="text-3xl font-bold text-foreground">Claims Management</h1>
            <p className="text-muted-foreground">Comprehensive view of all Forest Rights Act claims</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filter
            </Button>
            <Button size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatsCard
            title="Total Claims"
            value={claimsStats.total.toLocaleString()}
            change="+12.3%"
            changeType="positive"
            icon={FileText}
          />
          <StatsCard
            title="Pending"
            value={claimsStats.pending.toLocaleString()}
            change="-5.2%"
            changeType="negative"
            icon={Clock}
          />
          <StatsCard
            title="Approved"
            value={claimsStats.approved.toLocaleString()}
            change="+8.7%"
            changeType="positive"
            icon={CheckCircle}
          />
          <StatsCard
            title="Under Review"
            value={claimsStats.underReview.toLocaleString()}
            change="+3.1%"
            changeType="positive"
            icon={AlertTriangle}
          />
          <StatsCard
            title="Rejected"
            value={claimsStats.rejected.toLocaleString()}
            change="+1.2%"
            changeType="positive"
            icon={XCircle}
          />
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by claim ID, claimant name, or village..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="IFR">Individual Forest Rights</SelectItem>
                  <SelectItem value="CFR">Community Forest Rights</SelectItem>
                  <SelectItem value="CR">Community Rights</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Claims Table */}
        <Card>
          <CardHeader>
            <CardTitle>Claims List</CardTitle>
            <CardDescription>
              Showing {filteredClaims.length} of {allClaims.length} claims
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredClaims.map((claim) => (
                <div key={claim.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg">{claim.id}</h3>
                        {getStatusBadge(claim.status)}
                        <Badge variant="outline">{claim.type}</Badge>
                        <span className={`text-sm font-medium ${getPriorityColor(claim.priority)}`}>
                          {claim.priority} priority
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Claimant:</span> {claim.claimant}
                        </div>
                        <div>
                          <span className="font-medium">Village:</span> {claim.village}
                        </div>
                        <div>
                          <span className="font-medium">District:</span> {claim.district}
                        </div>
                        <div>
                          <span className="font-medium">Area:</span> {claim.area}
                        </div>
                      </div>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Submitted:</span> {claim.submitted}
                        </div>
                        <div>
                          <span className="font-medium">Last Updated:</span> {claim.lastUpdated}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm">Process</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
