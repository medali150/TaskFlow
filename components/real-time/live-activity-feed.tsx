"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Activity, CheckCircle2, Plus, MessageSquare, Users } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useState, useEffect } from "react"

interface ActivityItem {
  id: string
  type: "task_created" | "task_completed" | "task_updated" | "comment_added" | "user_joined"
  user: {
    name: string
    avatar: string
  }
  action: string
  target: string
  timestamp: number
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case "task_created":
      return <Plus className="h-4 w-4 text-green-500" />
    case "task_completed":
      return <CheckCircle2 className="h-4 w-4 text-blue-500" />
    case "task_updated":
      return <Activity className="h-4 w-4 text-orange-500" />
    case "comment_added":
      return <MessageSquare className="h-4 w-4 text-purple-500" />
    case "user_joined":
      return <Users className="h-4 w-4 text-indigo-500" />
    default:
      return <Activity className="h-4 w-4 text-gray-500" />
  }
}

export function LiveActivityFeed() {
  const [activities, setActivities] = useState<ActivityItem[]>([
    {
      id: "1",
      type: "task_completed",
      user: {
        name: "Sarah Wilson",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "completed",
      target: "Homepage wireframes",
      timestamp: Date.now() - 1000 * 60 * 30, // 30 minutes ago
    },
    {
      id: "2",
      type: "task_created",
      user: {
        name: "John Doe",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "created",
      target: "API documentation review",
      timestamp: Date.now() - 1000 * 60 * 60, // 1 hour ago
    },
    {
      id: "3",
      type: "comment_added",
      user: {
        name: "Mike Johnson",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "commented on",
      target: "Navigation component",
      timestamp: Date.now() - 1000 * 60 * 90, // 1.5 hours ago
    },
  ])

  // Simulate new activities
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newActivity: ActivityItem = {
          id: Math.random().toString(36).substr(2, 9),
          type: ["task_created", "task_completed", "task_updated", "comment_added"][
            Math.floor(Math.random() * 4)
          ] as any,
          user: {
            name: ["John Doe", "Sarah Wilson", "Mike Johnson", "Emily Davis"][Math.floor(Math.random() * 4)],
            avatar: "/placeholder.svg?height=32&width=32",
          },
          action: "updated",
          target: "Mobile app testing",
          timestamp: Date.now(),
        }

        setActivities((prev) => [newActivity, ...prev.slice(0, 9)]) // Keep only 10 most recent
      }
    }, 20000) // Every 20 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center">
          <Activity className="mr-2 h-4 w-4" />
          Live Activity
        </CardTitle>
        <CardDescription>Real-time team activity updates</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">{getActivityIcon(activity.type)}</div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user.name}</span> {activity.action}{" "}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-4 w-4">
                      <AvatarImage src={activity.user.avatar || "/placeholder.svg"} alt={activity.user.name} />
                      <AvatarFallback className="text-xs">
                        {activity.user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      Live
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
