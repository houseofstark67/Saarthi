"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Phone, MapPin, Clock, Shield, Ambulance, Car, AlertTriangle, CheckCircle, Navigation } from "lucide-react"

export default function EmergencySOSPage() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false)
  const [emergencyType, setEmergencyType] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  const emergencyTypes = [
    {
      type: "medical",
      label: "Medical Emergency",
      icon: Ambulance,
      color: "destructive",
      description: "Call ambulance and create green corridor",
    },
    {
      type: "police",
      label: "Police Emergency",
      icon: Shield,
      color: "primary",
      description: "Alert police and nearby patrol units",
    },
    {
      type: "breakdown",
      label: "Vehicle Breakdown",
      icon: Car,
      color: "accent",
      description: "Request roadside assistance",
    },
  ]

  const handleEmergencyCall = (type: string) => {
    setEmergencyType(type)
    setIsEmergencyActive(true)
    setProgress(0)

    // Simulate emergency response progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  const handleCancelEmergency = () => {
    setIsEmergencyActive(false)
    setEmergencyType(null)
    setProgress(0)
  }

  if (isEmergencyActive) {
    const selectedType = emergencyTypes.find((t) => t.type === emergencyType)
    const Icon = selectedType?.icon || AlertTriangle

    return (
      <div className="p-4 pb-20 lg:pb-4 space-y-6">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
            <Icon className="w-10 h-10 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-destructive">Emergency Active</h1>
          <p className="text-muted-foreground">Your emergency request has been sent</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Emergency Response Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Response Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${progress >= 20 ? "bg-primary" : "bg-muted"}`}></div>
                <span className={`text-sm ${progress >= 20 ? "text-foreground" : "text-muted-foreground"}`}>
                  Emergency request received
                </span>
                {progress >= 20 && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${progress >= 40 ? "bg-primary" : "bg-muted"}`}></div>
                <span className={`text-sm ${progress >= 40 ? "text-foreground" : "text-muted-foreground"}`}>
                  Location confirmed
                </span>
                {progress >= 40 && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${progress >= 60 ? "bg-primary" : "bg-muted"}`}></div>
                <span className={`text-sm ${progress >= 60 ? "text-foreground" : "text-muted-foreground"}`}>
                  Emergency services dispatched
                </span>
                {progress >= 60 && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${progress >= 80 ? "bg-primary" : "bg-muted"}`}></div>
                <span className={`text-sm ${progress >= 80 ? "text-foreground" : "text-muted-foreground"}`}>
                  Green corridor created
                </span>
                {progress >= 80 && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${progress >= 100 ? "bg-primary" : "bg-muted"}`}></div>
                <span className={`text-sm ${progress >= 100 ? "text-foreground" : "text-muted-foreground"}`}>
                  Help is on the way
                </span>
                {progress >= 100 && <CheckCircle className="w-4 h-4 text-primary ml-auto" />}
              </div>
            </div>
          </CardContent>
        </Card>

        {progress >= 100 && (
          <Card>
            <CardContent className="p-4">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Navigation className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Green Corridor Active</h3>
                  <p className="text-sm text-muted-foreground">
                    Traffic signals optimized for emergency vehicle passage
                  </p>
                </div>
                <Badge variant="secondary">ETA: 8 minutes</Badge>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1 bg-transparent" onClick={handleCancelEmergency}>
            Cancel Emergency
          </Button>
          <Button className="flex-1">
            <Phone className="w-4 h-4 mr-2" />
            Call Direct
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 pb-20 lg:pb-4 space-y-6">
      {/* Header */}
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold">Emergency SOS</h1>
        <p className="text-muted-foreground">Get immediate help when you need it most</p>
      </div>

      {/* Emergency Warning */}
      <Card className="border-destructive/20 bg-destructive/5">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
            <div>
              <h3 className="font-semibold text-destructive">Emergency Use Only</h3>
              <p className="text-sm text-muted-foreground">
                This feature is for genuine emergencies only. Misuse may result in penalties.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Types */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Select Emergency Type</h2>
        <div className="grid gap-4">
          {emergencyTypes.map((emergency) => {
            const Icon = emergency.icon
            return (
              <Card
                key={emergency.type}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleEmergencyCall(emergency.type)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        emergency.color === "destructive"
                          ? "bg-destructive/10 text-destructive"
                          : emergency.color === "primary"
                            ? "bg-primary/10 text-primary"
                            : "bg-accent/10 text-accent"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{emergency.label}</h3>
                      <p className="text-sm text-muted-foreground">{emergency.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Current Location */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Current Location
          </CardTitle>
          <CardDescription>Your location will be shared with emergency services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="font-medium">Koramangala, Bengaluru</p>
            <p className="text-sm text-muted-foreground">Latitude: 12.9352, Longitude: 77.6245</p>
            <Badge variant="outline" className="text-xs">
              Location accuracy: High
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle>Emergency Contacts</CardTitle>
          <CardDescription>Quick access to emergency numbers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "Police", number: "100", icon: Shield },
              { name: "Ambulance", number: "108", icon: Ambulance },
              { name: "Fire Department", number: "101", icon: AlertTriangle },
            ].map((contact) => {
              const Icon = contact.icon
              return (
                <div key={contact.name} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.number}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
