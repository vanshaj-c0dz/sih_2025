"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, AlertTriangle, FileText, Eye, Download } from "lucide-react"

interface Claim {
  id: string
  claimant: string
  village: string
  status: string
  submitted: string
}

interface ClaimTrackerProps {
  claims: Claim[]
}

export function ClaimTracker({ claims }: ClaimTrackerProps) {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "approved":
        return {
          icon: CheckCircle,
          color: "text-green-600",
          bgColor: "bg-green-100",
          label: "Approved",
          progress: 100,
        }
      case "under_review":
        return {
          icon: Clock,
          color: "text-blue-600",
          bgColor: "bg-blue-100",
          label: "Under Review",
          progress: 60,
        }
      case "pending_docs":
        return {
          icon: AlertTriangle,
          color: "text-amber-600",
          bgColor: "bg-amber-100",
          label: "Pending Documents",
          progress: 30,
        }
      default:
        return {
          icon: FileText,
          color: "text-gray-600",
          bgColor: "bg-gray-100",
          label: "Submitted",
          progress: 20,
        }
    }
  }

  const getProgressSteps = (status: string) => {
    const steps = [
      { label: "Submitted", completed: true },
      { label: "Document Review", completed: status !== "pending_docs" },
      { label: "Field Verification", completed: status === "approved" || status === "under_review" },
      { label: "Final Approval", completed: status === "approved" },
    ]
    return steps
  }

  return (
    <div className="space-y-4">
      {claims.map((claim) => {
        const statusInfo = getStatusInfo(claim.status)
        const steps = getProgressSteps(claim.status)
        const StatusIcon = statusInfo.icon

        return (
          <Card key={claim.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{claim.claimant}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <span>{claim.village}</span>
                    <span>•</span>
                    <span>{claim.id}</span>
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={`${statusInfo.bgColor} ${statusInfo.color} border-0`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusInfo.label}
                  </Badge>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{statusInfo.progress}%</span>
                </div>
                <Progress value={statusInfo.progress} className="h-2" />
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        step.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.completed ? <CheckCircle className="h-4 w-4" /> : <span>{index + 1}</span>}
                    </div>
                    <span className="text-xs text-center max-w-20">{step.label}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-sm text-muted-foreground">Submitted on {claim.submitted}</span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Receipt
                  </Button>
                  {claim.status === "pending_docs" && (
                    <Button size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Documents
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
