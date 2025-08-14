"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Mail, Shield } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

const mockTeamMembers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "admin" as const,
    avatar: "/placeholder.svg?height=40&width=40",
    status: "active" as const,
    joinedAt: "2024-01-15",
    lastActive: "2 hours ago",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah@example.com",
    role: "member" as const,
    avatar: "/placeholder.svg?height=40&width=40",
    status: "active" as const,
    joinedAt: "2024-01-20",
    lastActive: "1 day ago",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    role: "member" as const,
    avatar: "/placeholder.svg?height=40&width=40",
    status: "inactive" as const,
    joinedAt: "2024-02-01",
    lastActive: "1 week ago",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@example.com",
    role: "member" as const,
    avatar: "/placeholder.svg?height=40&width=40",
    status: "pending" as const,
    joinedAt: "2024-02-10",
    lastActive: "Never",
  },
]

export function TeamMembersList() {
  const { user } = useAuth()
  const isAdmin = user?.role === "admin"

  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members ({mockTeamMembers.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTeamMembers.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback>
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium">{member.name}</h3>
                    {member.role === "admin" && <Shield className="h-4 w-4 text-orange-500" />}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Mail className="h-3 w-3" />
                    <span>{member.email}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Last active: {member.lastActive}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Badge
                  variant={
                    member.status === "active" ? "default" : member.status === "pending" ? "secondary" : "outline"
                  }
                >
                  {member.status}
                </Badge>

                <Badge variant="outline">{member.role}</Badge>

                {isAdmin && member.id !== user?.id && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Role</DropdownMenuItem>
                      <DropdownMenuItem>Send Message</DropdownMenuItem>
                      <DropdownMenuItem>View Profile</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Remove Member</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
