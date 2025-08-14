"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Hash, Users, Phone, Video, MoreHorizontal, Settings, UserPlus } from "lucide-react"

export function ChatHeader() {
  return (
    <div className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur">
      <div className="flex items-center space-x-3">
        <Hash className="h-5 w-5 text-muted-foreground" />
        <div>
          <h1 className="font-semibold">general</h1>
          <p className="text-sm text-muted-foreground">Team-wide discussions and announcements</p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">4 members</span>
        </div>

        <div className="flex -space-x-1">
          {["John Doe", "Sarah Wilson", "Mike Johnson", "Emily Davis"].map((name, index) => (
            <Avatar key={index} className="h-6 w-6 border-2 border-background">
              <AvatarImage src="/placeholder.svg?height=24&width=24" alt={name} />
              <AvatarFallback className="text-xs">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>

        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="icon">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <UserPlus className="mr-2 h-4 w-4" />
                Add Members
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Channel Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
