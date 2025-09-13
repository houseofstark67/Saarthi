"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, AlertTriangle, CheckCircle, Clock, X } from "lucide-react"

interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "warning" | "success" | "error"
  timestamp: string
  read: boolean
}

export function NotificationsDropdown() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Traffic Incident Reported",
      message: "New accident reported at MG Road Junction",
      type: "warning",
      timestamp: "2 min ago",
      read: false,
    },
    {
      id: "2",
      title: "Emergency Response Activated",
      message: "Green corridor created for ambulance",
      type: "info",
      timestamp: "5 min ago",
      read: false,
    },
    {
      id: "3",
      title: "Violation Confirmed",
      message: "Signal jumping violation processed",
      type: "success",
      timestamp: "10 min ago",
      read: true,
    },
    {
      id: "4",
      title: "System Maintenance",
      message: "Scheduled maintenance completed successfully",
      type: "success",
      timestamp: "1 hour ago",
      read: true,
    },
    {
      id: "5",
      title: "High Traffic Alert",
      message: "Heavy congestion detected on Outer Ring Road",
      type: "warning",
      timestamp: "2 hours ago",
      read: false,
    },
  ])

  const router = useRouter()

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <X className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-blue-500" />
    }
  }

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id)

    // Navigate to relevant page based on notification type
    if (notification.title.includes("Traffic Incident")) {
      router.push("/government/incidents")
    } else if (notification.title.includes("Emergency")) {
      router.push("/government/emergency")
    } else if (notification.title.includes("Violation")) {
      router.push("/government/violations")
    } else if (notification.title.includes("Traffic Alert")) {
      router.push("/government/prediction")
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-96 overflow-y-auto">
          {notifications.map((notification) => (
            <DropdownMenuItem
              key={notification.id}
              className="flex items-start space-x-3 p-3 cursor-pointer hover:bg-accent"
              onClick={() => handleNotificationClick(notification)}
            >
              <div className="flex-shrink-0 mt-0.5">{getIcon(notification.type)}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p
                    className={`text-sm font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {notification.title}
                  </p>
                  {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                </div>
                <p className="text-xs text-muted-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
              </div>
            </DropdownMenuItem>
          ))}
        </div>
        {notifications.length === 0 && <div className="p-4 text-center text-muted-foreground">No notifications</div>}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
