"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Search, Plus, Hash } from "lucide-react"

const mockChannels = [
  {
    id: "general",
    name: "general",
    type: "channel",
    unreadCount: 3,
    lastMessage: "Let's discuss the new project timeline",
    lastActivity: "2 min ago",
  },
  {
    id: "website-redesign",
    name: "website-redesign",
    type: "channel",
    unreadCount: 0,
    lastMessage: "The wireframes look great!",
    lastActivity: "1 hour ago",
  },
  {
    id: "mobile-app",
    name: "mobile-app",
    type: "channel",
    unreadCount: 1,
    lastMessage: "API integration is complete",
    lastActivity: "3 hours ago",
  },
]

const mockDirectMessages = [
  {
    id: "sarah-wilson",
    name: "Sarah Wilson",
    avatar: "/placeholder.svg?height=32&width=32",
    status: "online",
    unreadCount: 2,
    lastMessage: "Can you review the designs?",
    lastActivity: "5 min ago",
  },
  {
    id: "mike-johnson",
    name: "Mike Johnson",
    avatar: "/placeholder.svg?height=32&width=32",
    status: "away",
    unreadCount: 0,
    lastMessage: "Thanks for the feedback!",
    lastActivity: "2 hours ago",
  },
  {
    id: "emily-davis",
    name: "Emily Davis",
    avatar: "/placeholder.svg?height=32&width=32",
    status: "offline",
    unreadCount: 0,
    lastMessage: "See you tomorrow",
    lastActivity: "1 day ago",
  },
]

export function ChatSidebar() {
  const [activeChat, setActiveChat] = useState("general")
  const [searchQuery, setSearchQuery] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "away":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className="w-80 border-r bg-card flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Team Chat</h2>
          <Button variant="ghost" size="icon">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Channels */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">CHANNELS</h3>
              <Button variant="ghost" size="sm">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-1">
              {mockChannels.map((channel) => (
                <Button
                  key={channel.id}
                  variant={activeChat === channel.id ? "secondary" : "ghost"}
                  className="w-full justify-start h-auto p-2"
                  onClick={() => setActiveChat(channel.id)}
                >
                  <div className="flex items-center space-x-2 w-full">
                    <Hash className="h-4 w-4 text-muted-foreground" />
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{channel.name}</span>
                        {channel.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {channel.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{channel.lastMessage}</p>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Direct Messages */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-muted-foreground">DIRECT MESSAGES</h3>
              <Button variant="ghost" size="sm">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-1">
              {mockDirectMessages.map((dm) => (
                <Button
                  key={dm.id}
                  variant={activeChat === dm.id ? "secondary" : "ghost"}
                  className="w-full justify-start h-auto p-2"
                  onClick={() => setActiveChat(dm.id)}
                >
                  <div className="flex items-center space-x-2 w-full">
                    <div className="relative">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={dm.avatar || "/placeholder.svg"} alt={dm.name} />
                        <AvatarFallback className="text-xs">
                          {dm.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 ${getStatusColor(dm.status)} border-2 border-background rounded-full`}
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{dm.name}</span>
                        {dm.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {dm.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{dm.lastMessage}</p>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
