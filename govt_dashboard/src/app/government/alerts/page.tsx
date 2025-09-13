"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Filter, MapPin, Clock, CheckCircle, X } from "lucide-react"
import { useState } from "react"

export default function AlertsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterSeverity, setFilterSeverity] = useState("all")

  const allAlerts = [
    {
      id: 1,
      type: "accident",
      location: "Koramangala 5th Block",
      time: "5 min ago",
      severity: "high",
      status: "active",
      description: "Multi-vehicle collision blocking two lanes",
      reportedBy: "Citizen Report #CR-2024-001",
    },
    {
      id: 2,
      type: "breakdown",
      location: "Outer Ring Road",
      time: "12 min ago",
      severity: "medium",
      status: "resolved",
      description: "Bus breakdown causing traffic slowdown",
      reportedBy: "Traffic Patrol Unit 5",
    },
    {
      id: 3,
      type: "construction",
      location: "Indiranagar",
      time: "25 min ago",
      severity: "low",
      status: "active",
      description: "Road maintenance work in progress",
      reportedBy: "BBMP Construction Team",
    },
    {
      id: 4,
      type: "signal",
      location: "Jayanagar 4th Block",
      time: "1 hour ago",
      severity: "medium",
      status: "in-progress",
      description: "Traffic signal malfunction causing delays",
      reportedBy: "Citizen Report #CR-2024-002",
    },
    {
      id: 5,
      type: "flooding",
      location: "Silk Board Junction",
      time: "2 hours ago",
      severity: "high",
      status: "active",
      description: "Water logging due to heavy rain",
      reportedBy: "Emergency Response Team",
    },
    {
      id: 6,
      type: "protest",
      location: "Freedom Park",
      time: "3 hours ago",
      severity: "medium",
      status: "resolved",
      description: "Peaceful demonstration affecting nearby roads",
      reportedBy: "Police Control Room",
    },
  ]

  const filteredAlerts = allAlerts.filter((alert) => {
    const matchesSearch =
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || alert.status === filterStatus
    const matchesSeverity = filterSeverity === "all" || alert.severity === filterSeverity

    return matchesSearch && matchesStatus && matchesSeverity
  })

  const handleResolveAlert = (alertId: number) => {
    console.log(`[v0] Resolving alert ${alertId}`)
    alert(`Alert ${alertId} has been marked as resolved`)
  }

  const handleDismissAlert = (alertId: number) => {
    console.log(`[v0] Dismissing alert ${alertId}`)
    alert(`Alert ${alertId} has been dismissed`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold font-varien">All Traffic Alerts</h1>
        <p className="text-muted-foreground font-geomanist">
          Monitor and manage all citizen-reported traffic incidents
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Filter & Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by location or incident type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Traffic Alerts ({filteredAlerts.length})
          </CardTitle>
          <CardDescription>Real-time incident reports from citizens and traffic units</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div key={alert.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div
                      className={`w-3 h-3 rounded-full mt-1 ${
                        alert.severity === "high"
                          ? "bg-destructive"
                          : alert.severity === "medium"
                            ? "bg-accent"
                            : "bg-primary"
                      }`}
                    ></div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium capitalize">{alert.type} Incident</h3>
                        <Badge
                          variant={
                            alert.status === "active"
                              ? "destructive"
                              : alert.status === "resolved"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {alert.status}
                        </Badge>
                        <Badge
                          variant={
                            alert.severity === "high"
                              ? "destructive"
                              : alert.severity === "medium"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {alert.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {alert.time}
                        </div>
                      </div>
                      <p className="text-sm">{alert.description}</p>
                      <p className="text-xs text-muted-foreground">Reported by: {alert.reportedBy}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {alert.status !== "resolved" && (
                      <>
                        <Button size="sm" variant="outline" onClick={() => handleResolveAlert(alert.id)}>
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Resolve
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleDismissAlert(alert.id)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
