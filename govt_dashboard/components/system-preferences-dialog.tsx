"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Settings } from "lucide-react"

interface SystemPreferencesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SystemPreferencesDialog({ open, onOpenChange }: SystemPreferencesDialogProps) {
  const [preferences, setPreferences] = useState({
    autoRefresh: true,
    refreshInterval: "30",
    darkMode: false,
    compactView: false,
    showAdvancedMetrics: true,
    enableSounds: true,
    language: "en",
    timezone: "Asia/Kolkata",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSuccess(true)

    setTimeout(() => {
      setIsSuccess(false)
      onOpenChange(false)
    }, 2000)
  }

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Preferences Updated</h3>
            <p className="text-muted-foreground">Your system preferences have been saved</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            System Preferences
          </DialogTitle>
          <DialogDescription>Customize your dashboard experience and system behavior</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Auto Refresh Dashboard</p>
                <p className="text-sm text-muted-foreground">Automatically update data</p>
              </div>
              <Switch
                checked={preferences.autoRefresh}
                onCheckedChange={(checked) => setPreferences({ ...preferences, autoRefresh: checked })}
              />
            </div>

            {preferences.autoRefresh && (
              <div className="space-y-2 ml-4">
                <Label>Refresh Interval</Label>
                <Select
                  value={preferences.refreshInterval}
                  onValueChange={(value) => setPreferences({ ...preferences, refreshInterval: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 seconds</SelectItem>
                    <SelectItem value="30">30 seconds</SelectItem>
                    <SelectItem value="60">1 minute</SelectItem>
                    <SelectItem value="300">5 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Compact View</p>
                <p className="text-sm text-muted-foreground">Reduce spacing and padding</p>
              </div>
              <Switch
                checked={preferences.compactView}
                onCheckedChange={(checked) => setPreferences({ ...preferences, compactView: checked })}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Advanced Metrics</p>
                <p className="text-sm text-muted-foreground">Show detailed analytics</p>
              </div>
              <Switch
                checked={preferences.showAdvancedMetrics}
                onCheckedChange={(checked) => setPreferences({ ...preferences, showAdvancedMetrics: checked })}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Sound Notifications</p>
                <p className="text-sm text-muted-foreground">Play sounds for alerts</p>
              </div>
              <Switch
                checked={preferences.enableSounds}
                onCheckedChange={(checked) => setPreferences({ ...preferences, enableSounds: checked })}
              />
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Language</Label>
                <Select
                  value={preferences.language}
                  onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                    <SelectItem value="kn">Kannada</SelectItem>
                    <SelectItem value="ta">Tamil</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select
                  value={preferences.timezone}
                  onValueChange={(value) => setPreferences({ ...preferences, timezone: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Kolkata">IST (UTC+5:30)</SelectItem>
                    <SelectItem value="UTC">UTC (UTC+0:00)</SelectItem>
                    <SelectItem value="Asia/Dubai">GST (UTC+4:00)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Preferences"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
