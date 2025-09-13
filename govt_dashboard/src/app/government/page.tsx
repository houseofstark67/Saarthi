"use client"

import type React from "react"
import Link from "next/link"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CreateAlertDialog } from "@/components/create-alert-dialog"
import { RerouteDialog } from "@/components/reroute-dialog"
import { EmergencyResponseDialog } from "@/components/emergency-response-dialog"
import { BroadcastDialog } from "@/components/broadcast-dialog"
import {
  MapPin,
  AlertTriangle,
  TrendingUp,
  Users,
  Car,
  Clock,
  Shield,
  Navigation,
  Phone,
  CheckCircle,
  Maximize,
  ZoomIn,
  ZoomOut,
  Move,
} from "lucide-react"

export default function GovernmentOverviewPage() {
  const [createAlertOpen, setCreateAlertOpen] = useState(false)
  const [rerouteOpen, setRerouteOpen] = useState(false)
  const [emergencyOpen, setEmergencyOpen] = useState(false)
  const [broadcastOpen, setBroadcastOpen] = useState(false)
  const [heatmapFullscreen, setHeatmapFullscreen] = useState(false)
  const [mapZoom, setMapZoom] = useState(1)
  const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const mapRef = useRef<HTMLDivElement>(null)

  const handleFullscreenToggle = (isFullscreen: boolean) => {
    console.log("[v0] Fullscreen toggle clicked:", isFullscreen)
    console.log("[v0] Current heatmapFullscreen state:", heatmapFullscreen)
    setHeatmapFullscreen(isFullscreen)
    console.log("[v0] Setting heatmapFullscreen to:", isFullscreen)
  }

  const topCongestedRoads = [
    { name: "MG Road", congestion: 85, incidents: 3, eta: "45 min delay" },
    { name: "Brigade Road", congestion: 78, incidents: 2, eta: "32 min delay" },
    { name: "Silk Board", congestion: 72, incidents: 4, eta: "28 min delay" },
    { name: "Electronic City", congestion: 68, incidents: 1, eta: "22 min delay" },
    { name: "Whitefield Road", congestion: 65, incidents: 2, eta: "18 min delay" },
  ]

  const recentAlerts = [
    {
      id: 1,
      type: "accident",
      location: "Koramangala 5th Block",
      time: "5 min ago",
      severity: "high",
      status: "active",
    },
    {
      id: 2,
      type: "breakdown",
      location: "Outer Ring Road",
      time: "12 min ago",
      severity: "medium",
      status: "resolved",
    },
    {
      id: 3,
      type: "construction",
      location: "Indiranagar",
      time: "25 min ago",
      severity: "low",
      status: "active",
    },
    {
      id: 4,
      type: "signal",
      location: "Jayanagar 4th Block",
      time: "1 hour ago",
      severity: "medium",
      status: "in-progress",
    },
  ]

  const stats = [
    {
      title: "Active Incidents",
      value: "23",
      change: "+5 from yesterday",
      icon: AlertTriangle,
      color: "destructive",
    },
    {
      title: "Emergency Calls",
      value: "8",
      change: "+2 from yesterday",
      icon: Phone,
      color: "primary",
    },
    {
      title: "Traffic Flow",
      value: "72%",
      change: "-8% from yesterday",
      icon: TrendingUp,
      color: "accent",
    },
    {
      title: "Response Time",
      value: "6.2 min",
      change: "-1.3 min improvement",
      icon: Clock,
      color: "secondary",
    },
  ]

  const handleZoomIn = () => {
    setMapZoom((prev) => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    setMapZoom((prev) => Math.max(prev - 0.25, 0.5))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - mapPosition.x,
      y: e.clientY - mapPosition.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    setMapPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const resetMapView = () => {
    setMapZoom(1)
    setMapPosition({ x: 0, y: 0 })
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Icon
                    className={`w-5 h-5 ${
                      stat.color === "destructive"
                        ? "text-destructive"
                        : stat.color === "primary"
                          ? "text-primary"
                          : stat.color === "accent"
                            ? "text-accent"
                            : "text-secondary"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.change}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Traffic Heatmap */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Live Traffic Heatmap - Bengaluru
            </CardTitle>
            <CardDescription>Real-time traffic conditions across the city</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`relative bg-muted rounded-lg ${
                heatmapFullscreen ? "fixed inset-4 z-50 shadow-2xl border border-border/50 backdrop-blur-sm" : "h-80"
              } flex items-center justify-center overflow-hidden transition-all duration-300`}
            >
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-background/90 backdrop-blur-sm shadow-lg border-border/50 w-10 h-10 p-0"
                  onClick={handleZoomIn}
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-background/90 backdrop-blur-sm shadow-lg border-border/50 w-10 h-10 p-0"
                  onClick={handleZoomOut}
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-background/90 backdrop-blur-sm shadow-lg border-border/50 w-10 h-10 p-0"
                  onClick={resetMapView}
                  title="Reset View"
                >
                  <Move className="w-4 h-4" />
                </Button>
              </div>

              {heatmapFullscreen && (
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-4 right-4 z-20 bg-background/90 backdrop-blur-sm shadow-lg border-border/50"
                  onClick={() => {
                    console.log("[v0] Exit fullscreen clicked")
                    handleFullscreenToggle(false)
                  }}
                >
                  Exit Fullscreen
                </Button>
              )}

              <div
                ref={mapRef}
                className="absolute inset-0 cursor-grab active:cursor-grabbing select-none"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{
                  transform: `scale(${mapZoom}) translate(${mapPosition.x / mapZoom}px, ${mapPosition.y / mapZoom}px)`,
                  transformOrigin: "center center",
                  transition: isDragging ? "none" : "transform 0.2s ease-out",
                }}
              >
                <div
                  className="absolute top-8 left-12 w-16 h-16 bg-destructive rounded-full animate-pulse opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
                  title="MG Road - Heavy Traffic"
                ></div>
                <div
                  className="absolute top-16 right-16 w-12 h-12 bg-destructive rounded-full animate-pulse opacity-70 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Brigade Road - Heavy Traffic"
                ></div>
                <div
                  className="absolute bottom-20 left-20 w-20 h-20 bg-destructive rounded-full animate-pulse opacity-90 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Silk Board - Heavy Traffic"
                ></div>

                <div
                  className="absolute top-32 left-32 w-10 h-10 bg-accent rounded-full animate-pulse opacity-60 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Electronic City - Moderate Traffic"
                ></div>
                <div
                  className="absolute bottom-32 right-24 w-14 h-14 bg-accent rounded-full animate-pulse opacity-65 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Whitefield - Moderate Traffic"
                ></div>

                <div
                  className="absolute top-24 right-32 w-8 h-8 bg-primary rounded-full animate-pulse opacity-50 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Indiranagar - Light Traffic"
                ></div>
                <div
                  className="absolute bottom-16 left-40 w-6 h-6 bg-primary rounded-full animate-pulse opacity-45 hover:opacity-100 cursor-pointer transition-opacity"
                  title="Jayanagar - Light Traffic"
                ></div>

                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                  <line
                    x1="10%"
                    y1="20%"
                    x2="90%"
                    y2="25%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="15%"
                    y1="40%"
                    x2="85%"
                    y2="45%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="20%"
                    y1="60%"
                    x2="80%"
                    y2="65%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="25%"
                    y1="80%"
                    x2="75%"
                    y2="85%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="20%"
                    y1="10%"
                    x2="30%"
                    y2="90%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="50%"
                    y1="5%"
                    x2="60%"
                    y2="95%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                  <line
                    x1="70%"
                    y1="15%"
                    x2="80%"
                    y2="85%"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted-foreground"
                  />
                </svg>
              </div>

              <div className="absolute bottom-4 left-4 z-20 bg-background/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-border/50">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-xs">Light</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <span className="text-xs">Moderate</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive rounded-full"></div>
                    <span className="text-xs">Heavy</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground text-center">
                  Zoom: {Math.round(mapZoom * 100)}% | Drag to pan
                </div>
              </div>

              <div className="absolute bottom-4 right-4 z-20 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-background/90 backdrop-blur-sm shadow-lg border-border/50"
                  onClick={() => {
                    console.log("[v0] Fullscreen button clicked")
                    handleFullscreenToggle(true)
                  }}
                >
                  <Maximize className="w-4 h-4 mr-1" />
                  Full Screen
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="bg-background/90 backdrop-blur-sm shadow-lg border-border/50"
                >
                  Export Data
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Congested Roads */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car className="w-5 h-5 text-primary" />
              Top 5 Congested Roads
            </CardTitle>
            <CardDescription>Current traffic hotspots requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCongestedRoads.map((road, index) => (
                <div key={road.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                        {index + 1}
                      </Badge>
                      <span className="font-medium">{road.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{road.congestion}%</p>
                      <p className="text-xs text-muted-foreground">{road.incidents} incidents</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Progress value={road.congestion} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{road.eta}</span>
                      <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                        Manage
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Real-time Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Real-time Citizen Alerts
            </CardTitle>
            <CardDescription>Recent incident reports from citizens</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        alert.severity === "high"
                          ? "bg-destructive"
                          : alert.severity === "medium"
                            ? "bg-accent"
                            : "bg-primary"
                      }`}
                    ></div>
                    <div>
                      <p className="font-medium text-sm capitalize">{alert.type}</p>
                      <p className="text-xs text-muted-foreground">
                        {alert.location} • {alert.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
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
                    {alert.status === "resolved" ? (
                      <CheckCircle className="w-4 h-4 text-primary" />
                    ) : (
                      <Button variant="ghost" size="sm">
                        Action
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/government/alerts">View All Alerts</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Quick Actions
          </CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
              onClick={() => setCreateAlertOpen(true)}
            >
              <AlertTriangle className="w-6 h-6" />
              <span className="text-sm">Create Alert</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
              onClick={() => setRerouteOpen(true)}
            >
              <Navigation className="w-6 h-6" />
              <span className="text-sm">Reroute Traffic</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
              onClick={() => setEmergencyOpen(true)}
            >
              <Phone className="w-6 h-6" />
              <span className="text-sm">Emergency Response</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
              onClick={() => setBroadcastOpen(true)}
            >
              <Users className="w-6 h-6" />
              <span className="text-sm">Broadcast Update</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Dialog Components */}
      <CreateAlertDialog open={createAlertOpen} onOpenChange={setCreateAlertOpen} />
      <RerouteDialog open={rerouteOpen} onOpenChange={setRerouteOpen} />
      <EmergencyResponseDialog open={emergencyOpen} onOpenChange={setEmergencyOpen} />
      <BroadcastDialog open={broadcastOpen} onOpenChange={setBroadcastOpen} />
    </div>
  )
}
