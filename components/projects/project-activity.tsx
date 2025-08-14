"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, MessageSquare, UserPlus, Calendar, AlertTriangle } from "lucide-react"

interface ProjectActivityProps {
  projectId: string
}

const mockActivity = [
  {
    id: "1",
    type: "task_completed",
    user: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "completed task",
    target: "Homepage wireframes",
    description: "Finished all wireframe designs for the new homepage",
    timestamp: "2024-01-18T14:30:00Z",
    icon: CheckCircle2,
    color: "text-green-500",
  },
  {
    id: "2",
    type: "task_assigned",
    user: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "assigned task",
    target: "API integration",
    description: "Assigned to Mike Johnson with high priority",
    timestamp: "2024-01-18T10:15:00Z",
    icon: Clock,
    color: "text-blue-500",
  },
  {
    id: "3",
    type: "comment",
    user: {
      name: "Mike Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "commented on",
    target: "Navigation component",
    description: "Added feedback about mobile responsiveness improvements",
    timestamp: "2024-01-17T16:45:00Z",
    icon: MessageSquare,
    color: "text-purple-500",
  },
  {
    id: "4",
    type: "member_added",
    user: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "added",
    target: "Emily Davis",
    description: "Added as a project member with design role",
    timestamp: "2024-01-17T09:20:00Z",
    icon: UserPlus,
    color: "text-indigo-500",
  },
  {
    id: "5",
    type: "deadline_updated",
    user: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "updated deadline for",
    target: "Content review",
    description: "Extended deadline to February 1st due to scope changes",
    timestamp: "2024-01-16T11:30:00Z",
    icon: Calendar,
    color: "text-orange-500",
  },
  {
    id: "6",
    type: "issue_reported",
    user: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    action: "reported issue in",
    target: "Design system",
    description: "Color contrast issues found in accessibility review",
    timestamp: "2024-01-15T13:15:00Z",
    icon: AlertTriangle,
    color: "text-red-500",
  },
]

const formatTimestamp = (timestamp: string) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) return "Just now"
  if (diffInHours < 24) return `${diffInHours} hours ago`
  if (diffInHours < 48) return "1 day ago"
  return `${Math.floor(diffInHours / 24)} days ago`
}

export function ProjectActivity({ projectId }: ProjectActivityProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Project Activity</h2>
        <p className="text-muted-foreground">Recent updates and changes in this project</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Feed</CardTitle>
          <CardDescription>All project activities in chronological order</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {mockActivity.map((activity, index) => (
              <div key={activity.id} className="flex items-start space-x-4">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.user.avatar || "/placeholder.svg"} alt={activity.user.name} />
                  <AvatarFallback className="text-xs">
                    {activity.user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2">
                    <activity.icon className={`h-4 w-4 ${activity.color}`} />
                    <p className="text-sm">
                      <span className="font-medium">{activity.user.name}</span> {activity.action}{" "}
                      <span className="font-medium">{activity.target}</span>
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {formatTimestamp(activity.timestamp)}
                    </Badge>
                  </div>

                  {activity.description && <p className="text-sm text-muted-foreground pl-6">{activity.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
