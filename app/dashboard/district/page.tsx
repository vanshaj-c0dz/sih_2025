"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Clock, CheckCircle, XCircle, MapPin } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import { useEffect, useState } from "react"
import { ClaimsQueue } from "@/components/claims-queue"

export default function DistrictVerification() {
  const { user, isLoading } = useAuth()

  // 🔹 Manage claims with state
  const [pendingClaims, setPendingClaims] = useState([
    {
      id: "FRA-2024-001",
      applicant: "Ramesh Kumar",
      village: "Khargone",
      area: "2.5 hectares",
      submitted: "2024-01-15",
      status: "pending_verification",
      priority: "high",
    },
    {
      id: "FRA-2024-002",
      applicant: "Sunita Devi",
      village: "Barwani",
      area: "1.8 hectares",
      submitted: "2024-01-14",
      status: "pending_verification",
      priority: "medium",
    },
    {
      id: "FRA-2024-003",
      applicant: "Mohan Singh",
      village: "Dhar",
      area: "3.2 hectares",
      submitted: "2024-01-13",
      status: "pending_verification",
      priority: "low",
    },
  ])

  const [completedClaims, setCompletedClaims] = useState<any[]>([])
  const [rejectedClaims, setRejectedClaims] = useState<any[]>([])

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "district")) {
      window.location.href = "/"
    }
  }, [user, isLoading])

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const districtStats = {
    totalClaims: 12847,
    pendingVerification: pendingClaims.length,
    approvedThisMonth: completedClaims.length,
    avgProcessingTime: 28,
    jurisdiction: "Bhopal District, Madhya Pradesh",
  }

  // 🔥 Handle approve/reject
  const handleAction = (action: "approve" | "reject", claim: any) => {
    setPendingClaims((prev) => prev.filter((c) => c.id !== claim.id))

    if (action === "approve") {
      setCompletedClaims((prev) => [...prev, { ...claim, status: "approved" }])
    } else if (action === "reject") {
      setRejectedClaims((prev) => [...prev, { ...claim, status: "rejected" }])
    }
  }

  return (
    <DashboardLayout userRole={user.role} userName={user.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">District Dashboard</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {districtStats.jurisdiction}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{districtStats.pendingVerification}</div>
              <p className="text-xs text-muted-foreground">Awaiting verification</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{districtStats.approvedThisMonth}</div>
              <p className="text-xs text-muted-foreground">This session</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejected</CardTitle>
              <XCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rejectedClaims.length}</div>
              <p className="text-xs text-muted-foreground">This session</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Time</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18 days</div>
              <p className="text-xs text-muted-foreground">Processing time</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pending">Pending Verification</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>

          {/* Pending */}
          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Claims Requiring Action</CardTitle>
                <CardDescription>Priority queue for verification and approval</CardDescription>
              </CardHeader>
              <CardContent>
                <ClaimsQueue claims={pendingClaims} onAction={handleAction} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Completed */}
          <TabsContent value="completed" className="space-y-4">
            <Card>
              {completedClaims.length > 0 ? (
                <CardContent>
                  {completedClaims.map((claim) => (
                    <div key={claim.id} className="p-2 border-b">
                      ✅ {claim.applicant} — {claim.village}
                    </div>
                  ))}
                </CardContent>
              ) : (
                <CardContent className="p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No completed verifications to show</h3>
                </CardContent>
              )}
            </Card>
          </TabsContent>

          {/* Rejected */}
          <TabsContent value="rejected" className="space-y-4">
            <Card>
              {rejectedClaims.length > 0 ? (
                <CardContent>
                  {rejectedClaims.map((claim) => (
                    <div key={claim.id} className="p-2 border-b">
                      ❌ {claim.applicant} — {claim.village}
                    </div>
                  ))}
                </CardContent>
              ) : (
                <CardContent className="p-6 text-center">
                  <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No rejected claims to show</h3>
                </CardContent>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
