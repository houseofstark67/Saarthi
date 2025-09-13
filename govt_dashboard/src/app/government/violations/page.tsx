"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Camera, Upload, Play, MapPin, Clock, AlertTriangle, CheckCircle, Eye, Maximize, Download } from "lucide-react"

export default function ViolationsPage() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [violations, setViolations] = useState([
    {
      id: "VIO-2024-001",
      type: "Signal Jumping",
      location: "MG Road Signal",
      timestamp: "2024-01-15 14:30:25",
      confidence: 95,
      status: "confirmed",
      vehicleNumber: "KA-01-AB-1234",
    },
    {
      id: "VIO-2024-002",
      type: "Wrong Lane",
      location: "Brigade Road",
      timestamp: "2024-01-15 13:45:12",
      confidence: 88,
      status: "under-review",
      vehicleNumber: "KA-02-CD-5678",
    },
    {
      id: "VIO-2024-003",
      type: "Signal Jumping",
      location: "Silk Board Junction",
      timestamp: "2024-01-15 12:20:45",
      confidence: 92,
      status: "confirmed",
      vehicleNumber: "KA-03-EF-9012",
    },
    {
      id: "VIO-2024-004",
      type: "Overspeeding",
      location: "Outer Ring Road",
      timestamp: "2024-01-15 11:15:30",
      confidence: 97,
      status: "penalty-issued",
      vehicleNumber: "KA-04-GH-3456",
    },
  ])

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setIsProcessing(true)
      setUploadProgress(0)

      // Simulate upload and processing
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsProcessing(false)
            return 100
          }
          return prev + 10
        })
      }, 300)
    }
  }

  const handleViewViolation = (violationId: string) => {
    console.log(`[v0] Opening video viewer for violation: ${violationId}`)
    alert(`Opening video evidence for ${violationId}`)
  }

  const handleConfirmViolation = (violationId: string) => {
    console.log(`[v0] Confirming violation: ${violationId}`)
    setViolations((prev) =>
      prev.map((violation) => (violation.id === violationId ? { ...violation, status: "confirmed" } : violation)),
    )
  }

  const handleFullScreen = () => {
    console.log(`[v0] Opening full screen view`)
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen()
    }
  }

  const handleExportData = () => {
    console.log(`[v0] Exporting violations data`)
    const csvContent = violations
      .map((v) => `${v.id},${v.type},${v.location},${v.timestamp},${v.vehicleNumber},${v.confidence}%,${v.status}`)
      .join("\n")

    const blob = new Blob([`ID,Type,Location,Timestamp,Vehicle,Confidence,Status\n${csvContent}`], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "violations-export.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default"
      case "under-review":
        return "secondary"
      case "penalty-issued":
        return "outline"
      default:
        return "outline"
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-primary"
    if (confidence >= 80) return "text-accent"
    return "text-muted-foreground"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Traffic Violations Detection</h1>
          <p className="text-muted-foreground">AI-powered violation detection and management system</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={handleFullScreen}>
            <Maximize className="w-4 h-4 mr-2" />
            Full Screen
          </Button>
          <Button variant="outline" onClick={handleExportData}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" />
            Upload Traffic Video
          </CardTitle>
          <CardDescription>Upload video footage for AI-powered violation detection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="video-upload">Select Video File</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6">
                <input id="video-upload" type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
                <label htmlFor="video-upload" className="flex flex-col items-center justify-center cursor-pointer">
                  <Camera className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground text-center mb-2">
                    Click to upload video or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">Supports MP4, AVI, MOV (Max 500MB)</p>
                </label>
              </div>
            </div>

            {isProcessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Processing video...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  AI is analyzing the video for traffic violations. This may take a few minutes.
                </p>
              </div>
            )}

            {uploadProgress === 100 && !isProcessing && (
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">Processing Complete</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Video processed successfully. 3 potential violations detected with high confidence.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Detection Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Total Violations</p>
                <p className="text-lg font-semibold">247</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Confirmed</p>
                <p className="text-lg font-semibold">189</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Under Review</p>
                <p className="text-lg font-semibold">42</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Camera className="w-4 h-4 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">Detection Rate</p>
                <p className="text-lg font-semibold">94.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Violations Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Detected Violations
          </CardTitle>
          <CardDescription>AI-detected traffic violations with confidence scores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
                <TableRow className="border-b">
                  <TableHead className="bg-background">Violation ID</TableHead>
                  <TableHead className="bg-background">Type</TableHead>
                  <TableHead className="bg-background">Location</TableHead>
                  <TableHead className="bg-background">Timestamp</TableHead>
                  <TableHead className="bg-background">Vehicle</TableHead>
                  <TableHead className="bg-background">Confidence</TableHead>
                  <TableHead className="bg-background">Status</TableHead>
                  <TableHead className="bg-background">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {violations.map((violation) => (
                  <TableRow key={violation.id}>
                    <TableCell className="font-medium">{violation.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{violation.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{violation.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{violation.timestamp}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{violation.vehicleNumber}</TableCell>
                    <TableCell>
                      <span className={`font-medium ${getConfidenceColor(violation.confidence)}`}>
                        {violation.confidence}%
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(violation.status)} className="capitalize">
                        {violation.status.replace("-", " ")}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" onClick={() => handleViewViolation(violation.id)}>
                          <Play className="w-3 h-3 mr-1" />
                          View
                        </Button>
                        {violation.status === "under-review" && (
                          <Button size="sm" variant="outline" onClick={() => handleConfirmViolation(violation.id)}>
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Confirm
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* AI Model Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            AI Detection Performance
          </CardTitle>
          <CardDescription>Model accuracy and performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h3 className="font-medium">Signal Jumping Detection</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Accuracy</span>
                  <span>96.5%</span>
                </div>
                <Progress value={96.5} className="h-2" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium">Wrong Lane Detection</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Accuracy</span>
                  <span>91.2%</span>
                </div>
                <Progress value={91.2} className="h-2" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium">Speed Violation Detection</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Accuracy</span>
                  <span>98.1%</span>
                </div>
                <Progress value={98.1} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
