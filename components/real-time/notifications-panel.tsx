"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useSocket } from "@/contexts/socket-context"
import { Bell, Check, X, AlertCircle, Info, CheckCircle } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "task_assigned":
      return <CheckCircle className="h-4 w-4 text-blue-500" />
    case "project_update":
      return <Info className="h-4 w-4 text-green-500" />
    case "comment_added":
      return <Bell className="h-4 w-4 text-purple-500" />
    default:
      return <AlertCircle className="h-4 w-4 text-orange-500" />
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "destructive"
    case "medium":
      return "secondary"
    case "low":
      return "outline"
    default:
      return "outline"
  }
}

export function NotificationsPanel() {
  const { notifications, markNotificationAsRead, clearAllNotifications } = useSocket()
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div>
          <CardTitle className="text-sm font-medium flex items-center">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2 text-xs">
                {unreadCount}
              </Badge>
            )}
          </CardTitle>
          <CardDescription>Real-time updates and alerts</CardDescription>
        </div>
        {notifications.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearAllNotifications}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {notifications.length > 0 ? (
          <ScrollArea className="h-64">
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-3 p-2 rounded-lg border ${
                    notification.read ? "bg-muted/50" : "bg-background"
                  }`}
                >
                  <div className="flex-shrink-0 mt-0.5">{getNotificationIcon(notification.type)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">{notification.title}</h4>
                      <Badge variant={getPriorityColor(notification.priority) as any} className="text-xs">
                        {notification.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{notification.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                      </span>
                      {!notification.read && (
                        <Button variant="ghost" size="sm" onClick={() => markNotificationAsRead(notification.id)}>
                          <Check className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No notifications yet</p>
        )}
      </CardContent>
    </Card>
  )
}
