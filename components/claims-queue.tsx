"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Eye, CheckCircle, XCircle, Clock, MapPin, FileText } from "lucide-react"

interface Claim {
  id: string
  claimant: string
  village: string
  type: "IFR" | "CFR" | "CR"
  submitted: string
  priority: "high" | "medium" | "low"
}

interface ClaimsQueueProps {
  claims: Claim[]
  onAction?: (action: "approve" | "reject" | "return", claim: Claim, notes: string) => void
}

export function ClaimsQueue({ claims, onAction }: ClaimsQueueProps) {
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null)
  const [reviewNotes, setReviewNotes] = useState("")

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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "IFR":
        return "bg-blue-100 text-blue-800"
      case "CFR":
        return "bg-purple-100 text-purple-800"
      case "CR":
        return "bg-teal-100 text-teal-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleAction = (action: "approve" | "reject" | "return", claim: Claim) => {
    console.log(`${action} claim ${claim.id} with notes: ${reviewNotes}`)

    if (onAction) {
      onAction(action, claim, reviewNotes) // 🔥 notify parent
    }

    setReviewNotes("")
    setSelectedClaim(null)
  }

  return (
    <div className="space-y-4">
      {claims.map((claim) => (
        <Card key={claim.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="font-semibold">{claim.claimant}</h4>
                  <Badge className={getPriorityColor(claim.priority)}>{claim.priority} priority</Badge>
                  <Badge className={getTypeColor(claim.type)}>{claim.type}</Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {claim.village}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {claim.id}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Submitted {claim.submitted}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" onClick={() => setSelectedClaim(claim)}>
                      <Eye className="h-4 w-4 mr-2" />
                      Review
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Claim Review - {claim.id}</DialogTitle>
                      <DialogDescription>Review documents and make verification decision</DialogDescription>
                    </DialogHeader>

                    <Tabs defaultValue="documents" className="space-y-4">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="documents">Documents</TabsTrigger>
                        <TabsTrigger value="details">Claim Details</TabsTrigger>
                        <TabsTrigger value="map">Location Map</TabsTrigger>
                        <TabsTrigger value="history">History</TabsTrigger>
                      </TabsList>

                      <TabsContent value="documents" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Document Viewer */}
                          <Card>
                            <CardContent className="p-4">
                              <h4 className="font-medium mb-3">Uploaded Documents</h4>
                              <div className="space-y-2">
                                {[
                                  { name: "Identity Proof.pdf", pages: 2 },
                                  { name: "Land Records.pdf", pages: 3 },
                                  { name: "Village Certificate.jpg", pages: 1 },
                                ].map((doc, index) => (
                                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                                    <span className="text-sm">{doc.name}</span>
                                    <Button variant="ghost" size="sm">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>

                          {/* Extracted Information */}
                          <Card>
                            <CardContent className="p-4">
                              <h4 className="font-medium mb-3">AI Extracted Data</h4>
                              <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Claimant Name:</span>
                                  <span className="font-medium">{claim.claimant}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Village:</span>
                                  <span className="font-medium">{claim.village}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Land Area:</span>
                                  <span className="font-medium">2.5 acres</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Survey Number:</span>
                                  <span className="font-medium">123/4A</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Coordinates:</span>
                                  <span className="font-medium">23.2599°N, 77.4126°E</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="details" className="space-y-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <h4 className="font-medium mb-2">Personal Information</h4>
                                <div className="space-y-2">
                                  <div>
                                    <span className="text-muted-foreground">Name:</span> {claim.claimant}
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Father's Name:</span> Shyam Kumar
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Age:</span> 45 years
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Occupation:</span> Farmer
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-medium mb-2">Land Information</h4>
                                <div className="space-y-2">
                                  <div>
                                    <span className="text-muted-foreground">Village:</span> {claim.village}
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">Block:</span> Berasia
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">District:</span> Bhopal
                                  </div>
                                  <div>
                                    <span className="text-muted-foreground">State:</span> Madhya Pradesh
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="map" className="space-y-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                              <div className="text-center">
                                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                                <p className="text-muted-foreground">Interactive map showing claimed parcel</p>
                                <p className="text-sm text-muted-foreground">Coordinates: 23.2599°N, 77.4126°E</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="history" className="space-y-4">
                        <Card>
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              {[
                                { date: "2024-01-15", action: "Claim submitted by NGO", user: "Field Officer" },
                                { date: "2024-01-16", action: "Documents uploaded and processed", user: "System" },
                                { date: "2024-01-17", action: "Assigned for verification", user: "District Office" },
                              ].map((entry, index) => (
                                <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                                  <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                                  <div className="flex-1">
                                    <p className="text-sm font-medium">{entry.action}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {entry.date} • {entry.user}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>

                    {/* Review Actions */}
                    <div className="space-y-4 pt-4 border-t">
                      <div>
                        <label className="text-sm font-medium">Review Notes</label>
                        <Textarea
                          value={reviewNotes}
                          onChange={(e) => setReviewNotes(e.target.value)}
                          placeholder="Add your verification notes and comments..."
                          className="mt-2"
                        />
                      </div>

                      <div className="flex justify-end gap-3">
                        <Button variant="destructive" onClick={() => handleAction("reject", claim)}>
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                        <Button variant="outline" onClick={() => handleAction("return", claim)}>
                          <Clock className="h-4 w-4 mr-2" />
                          Return for Correction
                        </Button>
                        <Button onClick={() => handleAction("approve", claim)}>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
