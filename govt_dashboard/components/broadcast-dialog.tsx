"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Radio, CheckCircle, AlertTriangle } from "lucide-react"

interface BroadcastDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BroadcastDialog({ open, onOpenChange }: BroadcastDialogProps) {
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const [urgency, setUrgency] = useState("")
  const [channels, setChannels] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const broadcastChannels = [
    { id: "sms", label: "SMS Alerts", count: "45,000 users" },
    { id: "app", label: "Mobile App", count: "32,000 users" },
    { id: "radio", label: "Traffic Radio", count: "Live broadcast" },
    { id: "social", label: "Social Media", count: "125,000 followers" },
    { id: "website", label: "Website Banner", count: "Real-time display" },
  ]

  const handleChannelChange = (channelId: string, checked: boolean) => {
    if (checked) {
      setChannels([...channels, channelId])
    } else {
      setChannels(channels.filter((id) => id !== channelId))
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
      setTitle("")
      setMessage("")
      setUrgency("")
      setChannels([])
    }, 2000)
  }

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Broadcast Sent Successfully</h3>
            <p className="text-muted-foreground">Your message has been delivered across all selected channels</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-primary" />
            Broadcast Public Update
          </DialogTitle>
          <DialogDescription>Send important traffic updates to citizens across multiple channels</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Broadcast Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Traffic Update: Road Closure"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="urgency">Urgency Level</Label>
              <Select value={urgency} onValueChange={setUrgency} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Critical - Immediate Action</SelectItem>
                  <SelectItem value="high">High - Important Update</SelectItem>
                  <SelectItem value="medium">Medium - General Info</SelectItem>
                  <SelectItem value="low">Low - Advisory</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message Content</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your broadcast message here. Keep it clear and actionable..."
              rows={4}
              required
            />
            <div className="text-xs text-muted-foreground">{message.length}/280 characters</div>
          </div>

          <div className="space-y-3">
            <Label>Broadcast Channels</Label>
            <div className="grid grid-cols-1 gap-3">
              {broadcastChannels.map((channel) => (
                <div key={channel.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    id={channel.id}
                    checked={channels.includes(channel.id)}
                    onCheckedChange={(checked) => handleChannelChange(channel.id, checked as boolean)}
                  />
                  <div className="flex-1">
                    <Label htmlFor={channel.id} className="font-medium cursor-pointer">
                      {channel.label}
                    </Label>
                    <p className="text-sm text-muted-foreground">{channel.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {urgency === "critical" && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-sm text-destructive">
                Critical broadcasts will interrupt regular programming and send push notifications
              </span>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || channels.length === 0}>
              {isSubmitting ? "Broadcasting..." : "Send Broadcast"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
