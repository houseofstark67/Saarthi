"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Navigation } from "lucide-react"

interface RerouteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RerouteDialog({ open, onOpenChange }: RerouteDialogProps) {
  const [step, setStep] = useState<"form" | "success">("form")
  const [formData, setFormData] = useState({
    route: "",
    affectedPeople: "",
    reason: "",
    alternativeRoute: "",
    duration: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Reroute submitted:", formData)
    setStep("success")
    setTimeout(() => {
      setStep("form")
      onOpenChange(false)
      setFormData({
        route: "",
        affectedPeople: "",
        reason: "",
        alternativeRoute: "",
        duration: "",
      })
    }, 2000)
  }

  if (step === "success") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4 animate-pulse" />
            <h3 className="text-lg font-semibold mb-2">Reroute Activated!</h3>
            <p className="text-sm text-muted-foreground text-center">
              Traffic rerouting has been implemented. Citizens will be notified of alternative routes.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-primary" />
            Reroute Traffic
          </DialogTitle>
          <DialogDescription>Create alternative routing for traffic management</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="route">Affected Route</Label>
            <Input
              id="route"
              value={formData.route}
              onChange={(e) => setFormData({ ...formData, route: e.target.value })}
              placeholder="e.g., MG Road to Brigade Road"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="affectedPeople">Estimated Affected People</Label>
            <Select
              value={formData.affectedPeople}
              onValueChange={(value) => setFormData({ ...formData, affectedPeople: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="100-500">100-500 people</SelectItem>
                <SelectItem value="500-1000">500-1,000 people</SelectItem>
                <SelectItem value="1000-5000">1,000-5,000 people</SelectItem>
                <SelectItem value="5000+">5,000+ people</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Rerouting</Label>
            <Textarea
              id="reason"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="Explain why rerouting is necessary"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="alternativeRoute">Alternative Route</Label>
            <Input
              id="alternativeRoute"
              value={formData.alternativeRoute}
              onChange={(e) => setFormData({ ...formData, alternativeRoute: e.target.value })}
              placeholder="Suggested alternative route"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Expected Duration</Label>
            <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30min">30 minutes</SelectItem>
                <SelectItem value="1hour">1 hour</SelectItem>
                <SelectItem value="2hours">2 hours</SelectItem>
                <SelectItem value="4hours">4 hours</SelectItem>
                <SelectItem value="1day">1 day</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Activate Reroute
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
