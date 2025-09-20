"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { SystemIntegrationMonitor } from "@/components/system-integration-monitor"

export default function IntegrationsPage() {
  return (
    <DashboardLayout userRole="admin" userName="System Administrator">
      <div className="space-y-6 animate-fade-in-up">
        <div>
          <h1 className="text-3xl font-bold text-foreground">System Integrations</h1>
          <p className="text-muted-foreground">Monitor and manage external system connections and APIs</p>
        </div>

        <SystemIntegrationMonitor />
      </div>
    </DashboardLayout>
  )
}
