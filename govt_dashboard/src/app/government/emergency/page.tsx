"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Phone,
  MapPin,
  Navigation,
  Ambulance,
  Shield,
  AlertTriangle,
  CheckCircle,
  Radio,
  Users,
  Car,
} from "lucide-react"

export default function EmergencyManagementPage() {
  const [activeEmergencies, setActiveEmergencies] = useState([
    {
      id: "EMG-2024-001",
      type: "medical",
      location: "MG Road Junction",
      caller: "Rajesh Kumar",
      time: "5 min ago",
      status: "dispatched",
      priority: "high",
      eta: "3 min",
      progress: 75,
      corridor: "active",
    },
    {
      id: "EMG-2024-002",
      type: "police",
      location: "Brigade Road",
      caller: "Priya Sharma",
      time: "12 min ago",
      status: "en-route",
      priority: "medium",
      eta: "8 min",
      progress: 45,
      corridor: "pending",
    },
  ])

  const handleCreateCorridor = (emergencyId: string) => {
    setActiveEmergencies((prev) =>
      prev.map((emergency) => (emergency.id === emergencyId ? { ...emergency, corridor: "active" } : emergency)),
    )
  }

  const handleBroadcastReroute = (emergencyId: string) => {
    console.log(`[v0] Broadcasting reroute for: ${emergencyId}`)
    // Simulate broadcasting reroute instructions
    alert(`Reroute instructions broadcasted for emergency ${emergencyId}. Citizens will receive navigation updates.`)
  }

  const handleContactUnit = (emergencyId: string) => {
    console.log(`[v0] Contacting response unit for: ${emergencyId}`)
    // Simulate contacting emergency unit
    alert(`Connecting to response unit for emergency ${emergencyId}...`)
  }

  const handleTrackVehicle = (emergencyId: string) => {
    console.log(`[v0] Tracking vehicle for: ${emergencyId}`)
    // Simulate opening vehicle tracking
    alert(`Opening real-time vehicle tracking for emergency ${emergencyId}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Emergency Management</h1>
        <p className="text-muted-foreground">Monitor and coordinate emergency responses across the city</p>
      </div>

      {/* Emergency Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">Active Calls</p>
                <p className="text-lg font-semibold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Ambulance className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Medical</p>
                <p className="text-lg font-semibold">5</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Police</p>
                <p className="text-lg font-semibold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-secondary" />
              <div>
                <p className="text-sm text-muted-foreground">Green Corridors</p>
                <p className="text-lg font-semibold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Emergencies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Active Emergency Requests
          </CardTitle>
          <CardDescription>Real-time emergency situations requiring immediate attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {activeEmergencies.map((emergency) => (
              <div key={emergency.id} className="border rounded-lg p-4 space-y-4">
                {/* Emergency Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        emergency.type === "medical"
                          ? "bg-destructive/10 text-destructive"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {emergency.type === "medical" ? (
                        <Ambulance className="w-5 h-5" />
                      ) : (
                        <Shield className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold">{emergency.id}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {emergency.type} Emergency • {emergency.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={emergency.priority === "high" ? "destructive" : "secondary"} className="capitalize">
                      {emergency.priority} Priority
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {emergency.status}
                    </Badge>
                  </div>
                </div>

                {/* Location and Caller Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Location</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{emergency.location}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Caller</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{emergency.caller}</p>
                  </div>
                </div>

                {/* Response Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">Response Progress</span>
                    <span className="text-muted-foreground">ETA: {emergency.eta}</span>
                  </div>
                  <Progress value={emergency.progress} className="h-2" />
                </div>

                <Separator />

                {/* Green Corridor Status */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Navigation className="w-4 h-4 text-primary" />
                      <span className="font-medium">Green Corridor</span>
                    </div>
                    <Badge variant={emergency.corridor === "active" ? "default" : "outline"} className="capitalize">
                      {emergency.corridor}
                    </Badge>
                  </div>

                  {emergency.corridor === "active" ? (
                    <div className="bg-primary/5 rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Green Corridor Active</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Traffic signals optimized along the emergency route. Estimated time saved: 4-6 minutes.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">
                        Green corridor not yet activated. Click below to create optimized route.
                      </p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">
                  {emergency.corridor === "pending" && (
                    <Button size="sm" onClick={() => handleCreateCorridor(emergency.id)}>
                      <Navigation className="w-4 h-4 mr-2" />
                      Create Green Corridor
                    </Button>
                  )}
                  <Button size="sm" variant="outline" onClick={() => handleBroadcastReroute(emergency.id)}>
                    <Radio className="w-4 h-4 mr-2" />
                    Broadcast Reroute
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleContactUnit(emergency.id)}>
                    <Phone className="w-4 h-4 mr-2" />
                    Contact Unit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleTrackVehicle(emergency.id)}>
                    <MapPin className="w-4 h-4 mr-2" />
                    Track Vehicle
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Response Units */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="w-5 h-5 text-primary" />
            Available Response Units
          </CardTitle>
          <CardDescription>Emergency vehicles and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { id: "AMB-001", type: "Ambulance", status: "available", location: "Koramangala Station" },
              { id: "AMB-002", type: "Ambulance", status: "dispatched", location: "En route to MG Road" },
              { id: "POL-001", type: "Police", status: "available", location: "Brigade Road Station" },
              { id: "POL-002", type: "Police", status: "busy", location: "Silk Board Junction" },
              { id: "FIRE-001", type: "Fire Truck", status: "available", location: "Central Fire Station" },
              { id: "AMB-003", type: "Ambulance", status: "maintenance", location: "Service Center" },
            ].map((unit) => (
              <Card key={unit.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{unit.id}</span>
                    <Badge
                      variant={
                        unit.status === "available"
                          ? "secondary"
                          : unit.status === "dispatched"
                            ? "default"
                            : unit.status === "busy"
                              ? "destructive"
                              : "outline"
                      }
                    >
                      {unit.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{unit.type}</p>
                  <p className="text-xs text-muted-foreground">{unit.location}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
