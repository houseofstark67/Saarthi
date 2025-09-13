"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Phone, Truck, Users, MapPin, Clock, AlertTriangle } from "lucide-react"

interface EmergencyResponseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EmergencyResponseDialog({ open, onOpenChange }: EmergencyResponseDialogProps) {
  const [incidentType, setIncidentType] = useState("")
  const [location, setLocation] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("")
  const [selectedUnits, setSelectedUnits] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const availableUnits = [
    { id: "patrol-01", name: "Patrol Unit 01", type: "Police", location: "MG Road", eta: "3 min", status: "available" },
    {
      id: "patrol-02",
      name: "Patrol Unit 02",
      type: "Police",
      location: "Brigade Road",
      eta: "5 min",
      status: "available",
    },
    {
      id: "ambulance-01",
      name: "Ambulance 01",
      type: "Medical",
      location: "Victoria Hospital",
      eta: "8 min",
      status: "available",
    },
    { id: "fire-01", name: "Fire Unit 01", type: "Fire", location: "Fire Station", eta: "12 min", status: "available" },
    { id: "tow-01", name: "Tow Truck 01", type: "Recovery", location: "Koramangala", eta: "15 min", status: "busy" },
    {
      id: "traffic-01",
      name: "Traffic Control",
      type: "Traffic",
      location: "Silk Board",
      eta: "6 min",
      status: "available",
    },
  ]

  const handleUnitToggle = (unitId: string) => {
    if (selectedUnits.includes(unitId)) {
      setSelectedUnits(selectedUnits.filter((id) => id !== unitId))
    } else {
      setSelectedUnits([...selectedUnits, unitId])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSuccess(true)

    setTimeout(() => {
      setIsSuccess(false)
      onOpenChange(false)
      // Reset form
      setIncidentType("")
      setLocation("")
      setDescription("")
      setPriority("")
      setSelectedUnits([])
    }, 2000)
  }

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Emergency Response Dispatched</h3>
            <p className="text-muted-foreground">Units have been notified and are en route</p>
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium">Response ID: ER-2024-{Math.floor(Math.random() * 1000)}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-destructive" />
            Emergency Response Dispatch
          </DialogTitle>
          <DialogDescription>Coordinate immediate response to traffic emergencies and incidents</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="incident-type">Incident Type</Label>
                <Select value={incidentType} onValueChange={setIncidentType} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select incident type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="accident">Traffic Accident</SelectItem>
                    <SelectItem value="medical">Medical Emergency</SelectItem>
                    <SelectItem value="fire">Fire Incident</SelectItem>
                    <SelectItem value="breakdown">Vehicle Breakdown</SelectItem>
                    <SelectItem value="hazmat">Hazardous Materials</SelectItem>
                    <SelectItem value="weather">Weather Emergency</SelectItem>
                    <SelectItem value="security">Security Incident</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority Level</Label>
                <Select value={priority} onValueChange={setPriority} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="critical">Critical - Life Threatening</SelectItem>
                    <SelectItem value="high">High - Major Incident</SelectItem>
                    <SelectItem value="medium">Medium - Moderate Impact</SelectItem>
                    <SelectItem value="low">Low - Minor Issue</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Incident Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter exact location or landmark"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Incident Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed description of the incident..."
                  rows={6}
                  required
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Available Response Units</h3>
                <p className="text-sm text-muted-foreground">Select units to dispatch to the incident</p>
              </div>
              <Badge variant="outline">{selectedUnits.length} units selected</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableUnits.map((unit) => (
                <div
                  key={unit.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedUnits.includes(unit.id)
                      ? "border-primary bg-primary/5"
                      : unit.status === "busy"
                        ? "border-muted bg-muted/50 cursor-not-allowed"
                        : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => unit.status === "available" && handleUnitToggle(unit.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {unit.type === "Police" && <Users className="w-4 h-4 text-blue-500" />}
                      {unit.type === "Medical" && <Phone className="w-4 h-4 text-red-500" />}
                      {unit.type === "Fire" && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                      {unit.type === "Recovery" && <Truck className="w-4 h-4 text-green-500" />}
                      {unit.type === "Traffic" && <MapPin className="w-4 h-4 text-purple-500" />}
                      <span className="font-medium">{unit.name}</span>
                    </div>
                    <Badge variant={unit.status === "available" ? "secondary" : "outline"}>{unit.status}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>Type: {unit.type}</p>
                    <p>Location: {unit.location}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>ETA: {unit.eta}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {priority === "critical" && (
            <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div>
                <p className="font-medium text-destructive">Critical Priority Alert</p>
                <p className="text-sm text-destructive/80">
                  All available units will be automatically notified. Emergency protocols activated.
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || selectedUnits.length === 0}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isSubmitting ? "Dispatching..." : "Dispatch Emergency Response"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
