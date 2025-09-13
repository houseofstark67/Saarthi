"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Search, Filter, CheckCircle, XCircle, Clock, MapPin, Calendar } from "lucide-react"

export default function IncidentReportsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [incidents, setIncidents] = useState([
    {
      id: "INC-2024-001",
      type: "accident",
      location: "MG Road Junction",
      reporter: "Rajesh Kumar",
      time: "2024-01-15 14:30",
      status: "pending",
      severity: "high",
      description: "Multi-vehicle collision blocking two lanes",
    },
    {
      id: "INC-2024-002",
      type: "breakdown",
      location: "Outer Ring Road",
      reporter: "Priya Sharma",
      time: "2024-01-15 13:45",
      status: "verified",
      severity: "medium",
      description: "Bus breakdown causing traffic backup",
    },
    {
      id: "INC-2024-003",
      type: "construction",
      location: "Brigade Road",
      reporter: "Amit Singh",
      time: "2024-01-15 12:20",
      status: "resolved",
      severity: "low",
      description: "Unscheduled road maintenance work",
    },
    {
      id: "INC-2024-004",
      type: "signal",
      location: "Silk Board Signal",
      reporter: "Meera Reddy",
      time: "2024-01-15 11:15",
      status: "in-progress",
      severity: "medium",
      description: "Traffic signal malfunction causing delays",
    },
    {
      id: "INC-2024-005",
      type: "accident",
      location: "Electronic City",
      reporter: "Kiran Patel",
      time: "2024-01-15 10:30",
      status: "pending",
      severity: "high",
      description: "Motorcycle accident with injuries reported",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "destructive"
      case "verified":
        return "default"
      case "in-progress":
        return "secondary"
      case "resolved":
        return "outline"
      default:
        return "outline"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-destructive"
      case "medium":
        return "text-accent"
      case "low":
        return "text-primary"
      default:
        return "text-muted-foreground"
    }
  }

  const handleVerifyIncident = (incidentId: string) => {
    console.log(`[v0] Verifying incident: ${incidentId}`)
    setIncidents((prev) =>
      prev.map((incident) => (incident.id === incidentId ? { ...incident, status: "verified" } : incident)),
    )
  }

  const handleCloseIncident = (incidentId: string) => {
    console.log(`[v0] Closing incident: ${incidentId}`)
    setIncidents((prev) =>
      prev.map((incident) => (incident.id === incidentId ? { ...incident, status: "resolved" } : incident)),
    )
  }

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      searchQuery === "" ||
      incident.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      incident.reporter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      incident.id.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || incident.status === statusFilter
    const matchesType = typeFilter === "all" || incident.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Incident Reports</h1>
        <p className="text-muted-foreground">Manage and respond to citizen-reported traffic incidents</p>
      </div>

      {/* Filters and Search */}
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
                  placeholder="Search by location, reporter, or incident ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="accident">Accident</SelectItem>
                <SelectItem value="breakdown">Breakdown</SelectItem>
                <SelectItem value="construction">Construction</SelectItem>
                <SelectItem value="signal">Signal Issue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Incidents Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Recent Incidents
          </CardTitle>
          <CardDescription>
            {incidents.length} incidents reported • {incidents.filter((i) => i.status === "pending").length} pending
            review
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
                <TableRow className="border-b">
                  <TableHead className="bg-background">Incident ID</TableHead>
                  <TableHead className="bg-background">Type</TableHead>
                  <TableHead className="bg-background">Location</TableHead>
                  <TableHead className="bg-background">Reporter</TableHead>
                  <TableHead className="bg-background">Time</TableHead>
                  <TableHead className="bg-background">Severity</TableHead>
                  <TableHead className="bg-background">Status</TableHead>
                  <TableHead className="bg-background">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIncidents.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">{incident.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {incident.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{incident.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>{incident.reporter}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <span className="text-sm">{incident.time}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`text-sm font-medium capitalize ${getSeverityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(incident.status)} className="capitalize">
                        {incident.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {incident.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleVerifyIncident(incident.id)}
                              className="bg-transparent"
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Verify
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCloseIncident(incident.id)}
                              className="bg-transparent"
                            >
                              <XCircle className="w-3 h-3 mr-1" />
                              Reject
                            </Button>
                          </>
                        )}
                        {incident.status === "verified" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleCloseIncident(incident.id)}
                            className="bg-transparent"
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Resolve
                          </Button>
                        )}
                        {incident.status === "in-progress" && (
                          <Button size="sm" variant="outline" className="bg-transparent">
                            <Clock className="w-3 h-3 mr-1" />
                            Update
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

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-lg font-semibold">{incidents.filter((i) => i.status === "pending").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Verified</p>
                <p className="text-lg font-semibold">{incidents.filter((i) => i.status === "verified").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-lg font-semibold">{incidents.filter((i) => i.status === "in-progress").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="w-4 h-4 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-lg font-semibold">{incidents.filter((i) => i.status === "resolved").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
