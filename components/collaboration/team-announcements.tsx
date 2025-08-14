"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Megaphone, Pin, Plus } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const mockAnnouncements = [
  {
    id: "1",
    title: "Q1 Planning Meeting",
    content:
      "Join us for the quarterly planning meeting this Friday at 2 PM. We'll discuss project priorities and resource allocation.",
    author: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    priority: "high",
    pinned: true,
  },
  {
    id: "2",
    title: "New Design System Available",
    content:
      "The updated design system is now available in Figma. Please use the new components for all upcoming projects.",
    author: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    priority: "medium",
    pinned: false,
  },
  {
    id: "3",
    title: "Office Holiday Schedule",
    content: "Please note the upcoming holiday schedule. The office will be closed from Dec 24-26 and Jan 1-2.",
    author: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: Date.now() - 1000 * 60 * 60 * 72, // 3 days ago
    priority: "low",
    pinned: false,
  },
]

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

export function TeamAnnouncements() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center">
            <Megaphone className="mr-2 h-5 w-5" />
            Team Announcements
          </CardTitle>
          <CardDescription>Important updates and news</CardDescription>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-4">
            {mockAnnouncements.map((announcement) => (
              <div key={announcement.id} className="p-3 border rounded-lg space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-sm">{announcement.title}</h3>
                    {announcement.pinned && <Pin className="h-4 w-4 text-orange-500" />}
                  </div>
                  <Badge variant={getPriorityColor(announcement.priority) as any} className="text-xs">
                    {announcement.priority}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground">{announcement.content}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage
                        src={announcement.author.avatar || "/placeholder.svg"}
                        alt={announcement.author.name}
                      />
                      <AvatarFallback className="text-xs">
                        {announcement.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{announcement.author.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(announcement.timestamp), { addSuffix: true })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
