"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardLayout } from "@/components/dashboard-layout"
import { AIAssetExplorer } from "@/components/ai-asset-explorer"
import { DecisionSupportSystem } from "@/components/decision-support-system"

export default function AIAssetsPage({ params }: { params: { role: string } }) {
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

  return (
    <DashboardLayout userRole={getUserRole()} userName={getUserName()}>
      <div className="space-y-6 animate-fade-in-up">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Asset Mapping & Decision Support</h1>
          <p className="text-muted-foreground">
            Advanced AI-powered tools for asset detection and policy decision support
          </p>
        </div>

        <Tabs defaultValue="assets" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="assets">AI Asset Mapping</TabsTrigger>
            <TabsTrigger value="dss">Decision Support System</TabsTrigger>
          </TabsList>

          <TabsContent value="assets">
            <AIAssetExplorer />
          </TabsContent>

          <TabsContent value="dss">
            <DecisionSupportSystem />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
