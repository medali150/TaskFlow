"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSocket } from "@/contexts/socket-context"
import { Users } from "lucide-react"

export function OnlineUsers() {
  const { onlineUsers } = useSocket()

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center">
          <Users className="mr-2 h-4 w-4" />
          Online Now ({onlineUsers.length})
        </CardTitle>
        <CardDescription>Team members currently active</CardDescription>
      </CardHeader>
      <CardContent>
        {onlineUsers.length > 0 ? (
          <div className="space-y-2">
            {onlineUsers.map((user) => (
              <div key={user} className="flex items-center space-x-2">
                <div className="relative">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=24&width=24" alt={user} />
                    <AvatarFallback className="text-xs">
                      {user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                </div>
                <span className="text-sm">{user}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No one else is online</p>
        )}
      </CardContent>
    </Card>
  )
}
