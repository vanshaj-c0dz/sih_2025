"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, FileText, CheckCircle, AlertCircle, X } from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  size: number
  type: string
  status: "uploading" | "processing" | "completed" | "error"
  extractedData?: {
    claimantName?: string
    village?: string
    landArea?: string
    coordinates?: string
  }
}

export function UploadClaimForm() {
  const [formData, setFormData] = useState({
    claimType: "",
    village: "",
    claimantName: "",
    fatherName: "",
    landArea: "",
    surveyNumber: "",
    description: "",
  })
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])

    files.forEach((file) => {
      const fileId = Math.random().toString(36).substr(2, 9)
      const newFile: UploadedFile = {
        id: fileId,
        name: file.name,
        size: file.size,
        type: file.type,
        status: "uploading",
      }

      setUploadedFiles((prev) => [...prev, newFile])

      // Simulate file upload and OCR processing
      setTimeout(() => {
        setUploadedFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, status: "processing" } : f)))

        // Simulate OCR extraction after processing
        setTimeout(() => {
          const mockExtractedData = {
            claimantName: "Ramesh Kumar",
            village: "Khajuri Kalan",
            landArea: "2.5 acres",
            coordinates: "23.2599° N, 77.4126° E",
          }

          setUploadedFiles((prev) =>
            prev.map((f) => (f.id === fileId ? { ...f, status: "completed", extractedData: mockExtractedData } : f)),
          )

          // Auto-fill form with extracted data
          setFormData((prev) => ({
            ...prev,
            claimantName: mockExtractedData.claimantName,
            village: mockExtractedData.village,
            landArea: mockExtractedData.landArea,
          }))
        }, 2000)
      }, 1000)
    })
  }

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Reset form
    setFormData({
      claimType: "",
      village: "",
      claimantName: "",
      fatherName: "",
      landArea: "",
      surveyNumber: "",
      description: "",
    })
    setUploadedFiles([])
    setIsSubmitting(false)

    alert("Claim submitted successfully! Tracking ID: FRA/MP/BPL/2024/001241")
  }

  const getFileStatusIcon = (status: UploadedFile["status"]) => {
    switch (status) {
      case "uploading":
        return <Upload className="h-4 w-4 text-blue-500 animate-pulse" />
      case "processing":
        return <FileText className="h-4 w-4 text-amber-500 animate-pulse" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getFileStatusBadge = (status: UploadedFile["status"]) => {
    const variants = {
      uploading: "secondary",
      processing: "secondary",
      completed: "default",
      error: "destructive",
    } as const

    const labels = {
      uploading: "Uploading",
      processing: "Processing OCR",
      completed: "Ready",
      error: "Error",
    }

    return <Badge variant={variants[status]}>{labels[status]}</Badge>
  }

  return (
    <div className="space-y-6">
      {/* File Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Documents
          </CardTitle>
          <CardDescription>
            Upload scanned documents (PDF/Images). Our AI will automatically extract claim information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Upload Area */}
           <div className="relative border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
  <div className="space-y-2">
    <p className="text-sm font-medium">Drop files here or click to browse</p>
    <p className="text-xs text-muted-foreground">Supports PDF, JPG, PNG files up to 10MB each</p>
  </div>

  <input
    type="file"
    multiple
    accept=".pdf,.jpg,.jpeg,.png"
    onChange={handleFileUpload}
    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
  />
</div>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium">Uploaded Files</h4>
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
                    {getFileStatusIcon(file.status)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      {file.status === "processing" && <Progress value={65} className="h-1 mt-2" />}
                    </div>
                    <div className="flex items-center gap-2">
                      {getFileStatusBadge(file.status)}
                      <Button variant="ghost" size="sm" onClick={() => removeFile(file.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Extracted Data Preview */}
            {uploadedFiles.some((f) => f.extractedData) && (
              <Card className="bg-green-50 border-green-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    AI Extracted Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  {uploadedFiles
                    .filter((f) => f.extractedData)
                    .map((file) => (
                      <div key={file.id} className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Claimant:</span> {file.extractedData?.claimantName}
                        </div>
                        <div>
                          <span className="font-medium">Village:</span> {file.extractedData?.village}
                        </div>
                        <div>
                          <span className="font-medium">Land Area:</span> {file.extractedData?.landArea}
                        </div>
                        <div>
                          <span className="font-medium">Coordinates:</span> {file.extractedData?.coordinates}
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Claim Details Form */}
      <Card>
        <CardHeader>
          <CardTitle>Claim Details</CardTitle>
          <CardDescription>
            Review and complete the claim information. Fields marked with * are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="claimType">Claim Type *</Label>
              <Select
                value={formData.claimType}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, claimType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select claim type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ifr">Individual Forest Rights (IFR)</SelectItem>
                  <SelectItem value="cfr">Community Forest Rights (CFR)</SelectItem>
                  <SelectItem value="cr">Community Rights (CR)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="village">Village *</Label>
              <Input
                id="village"
                value={formData.village}
                onChange={(e) => setFormData((prev) => ({ ...prev, village: e.target.value }))}
                placeholder="Enter village name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="claimantName">Claimant Name *</Label>
              <Input
                id="claimantName"
                value={formData.claimantName}
                onChange={(e) => setFormData((prev) => ({ ...prev, claimantName: e.target.value }))}
                placeholder="Enter claimant's full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fatherName">Father's Name</Label>
              <Input
                id="fatherName"
                value={formData.fatherName}
                onChange={(e) => setFormData((prev) => ({ ...prev, fatherName: e.target.value }))}
                placeholder="Enter father's name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="landArea">Land Area (in acres)</Label>
              <Input
                id="landArea"
                value={formData.landArea}
                onChange={(e) => setFormData((prev) => ({ ...prev, landArea: e.target.value }))}
                placeholder="Enter land area"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="surveyNumber">Survey Number</Label>
              <Input
                id="surveyNumber"
                value={formData.surveyNumber}
                onChange={(e) => setFormData((prev) => ({ ...prev, surveyNumber: e.target.value }))}
                placeholder="Enter survey number"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="description">Additional Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Enter any additional details about the claim"
                rows={3}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit Section */}
      <div className="flex justify-end gap-3">
        <Button variant="outline">Save as Draft</Button>
        <Button
          onClick={handleSubmit}
          disabled={!formData.claimType || !formData.village || !formData.claimantName || isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Claim"}
        </Button>
      </div>
    </div>
  )
}
