"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { getSocket, type SocketEvent } from "@/lib/socket"
import { useAuth } from "./auth-context"
import { useToast } from "@/hooks/use-toast"

interface SocketContextType {
  isConnected: boolean
  onlineUsers: string[]
  notifications: Notification[]
  markNotificationAsRead: (id: string) => void
  clearAllNotifications: () => void
}

interface Notification {
  id: string
  type: string
  title: string
  message: string
  priority: "low" | "medium" | "high"
  timestamp: number
  read: boolean
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export function SocketProvider({ children }: { children: ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState<string[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    if (!user) return

    const socket = getSocket()

    // Connection events
    socket.on("connect", () => {
      setIsConnected(true)
      toast({
        title: "Connected",
        description: "Real-time updates are now active",
      })
    })

    socket.on("disconnect", () => {
      setIsConnected(false)
      toast({
        title: "Disconnected",
        description: "Attempting to reconnect...",
        variant: "destructive",
      })
    })

    // Task update events
    socket.on("task_update", (event: SocketEvent) => {
      const { type, data } = event

      switch (type) {
        case "task_created":
          toast({
            title: "New Task Created",
            description: `${data.createdBy} created "${data.title}"`,
          })
          break
        case "task_updated":
          toast({
            title: "Task Updated",
            description: `${data.updatedBy} updated "${data.title}"`,
          })
          break
        case "task_completed":
          toast({
            title: "Task Completed",
            description: `${data.completedBy} completed "${data.title}"`,
          })
          break
      }
    })

    // User presence events
    socket.on("user_presence", (event: SocketEvent) => {
      const { data } = event

      setOnlineUsers((prev) => {
        const filtered = prev.filter((u) => u !== data.name)
        if (data.status === "online") {
          return [...filtered, data.name]
        }
        return filtered
      })

      if (data.status === "online" && data.name !== user.name) {
        toast({
          title: "User Online",
          description: `${data.name} is now online`,
        })
      }
    })

    // Notification events
    socket.on("notification", (notification: Notification) => {
      setNotifications((prev) => [notification, ...prev])

      // Show toast for high priority notifications
      if (notification.priority === "high") {
        toast({
          title: notification.title,
          description: notification.message,
          variant: "destructive",
        })
      }
    })

    return () => {
      socket.off("connect")
      socket.off("disconnect")
      socket.off("task_update")
      socket.off("user_presence")
      socket.off("notification")
    }
  }, [user, toast])

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const clearAllNotifications = () => {
    setNotifications([])
  }

  return (
    <SocketContext.Provider
      value={{
        isConnected,
        onlineUsers,
        notifications,
        markNotificationAsRead,
        clearAllNotifications,
      }}
    >
      {children}
    </SocketContext.Provider>
  )
}

export function useSocket() {
  const context = useContext(SocketContext)
  if (context === undefined) {
    throw new Error("useSocket must be used within a SocketProvider")
  }
  return context
}
