"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ArrowLeft, MoreHorizontal, Settings, Users, Calendar, CheckCircle2 } from "lucide-react"
import Link from "next/link"

interface ProjectHeaderProps {
  projectId: string
}

// Mock project data - in real app this would come from API
const mockProject = {
  id: "1",
  name: "Website Redesign",
  description: "Complete overhaul of company website with modern design and improved UX",
  status: "in-progress",
  priority: "high",
  progress: 65,
  dueDate: "2024-02-15",
  owner: {
    name: "John Doe",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  members: [
    { name: "Sarah Wilson", avatar: "/placeholder.svg?height=24&width=24" },
    { name: "Mike Johnson", avatar: "/placeholder.svg?height=24&width=24" },
    { name: "Emily Davis", avatar: "/placeholder.svg?height=24&width=24" },
  ],
  tasksCompleted: 13,
  totalTasks: 20,
}

export function ProjectHeader({ projectId }: ProjectHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/projects">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{mockProject.name}</h1>
          <p className="text-muted-foreground">{mockProject.description}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Project Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Users className="mr-2 h-4 w-4" />
              Manage Members
            </DropdownMenuItem>
            <DropdownMenuItem>Duplicate Project</DropdownMenuItem>
            <DropdownMenuItem>Archive Project</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete Project</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="h-4 w-4 text-blue-500" />
          <Badge variant="secondary">{mockProject.status.replace("-", " ")}</Badge>
        </div>

        <div className="flex items-center space-x-2">
          <Badge variant="destructive">{mockProject.priority} priority</Badge>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Due {mockProject.dueDate}</span>
        </div>

        <div className="flex items-center space-x-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={mockProject.owner.avatar || "/placeholder.svg"} alt={mockProject.owner.name} />
            <AvatarFallback className="text-xs">
              {mockProject.owner.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">Owner: {mockProject.owner.name}</span>
        </div>

        <div className="flex items-center space-x-1">
          <div className="flex -space-x-1">
            {mockProject.members.slice(0, 3).map((member, index) => (
              <Avatar key={index} className="h-6 w-6 border-2 border-background">
                <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                <AvatarFallback className="text-xs">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            ))}
            {mockProject.members.length > 3 && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-muted text-xs">
                +{mockProject.members.length - 3}
              </div>
            )}
          </div>
          <span className="text-sm text-muted-foreground ml-2">{mockProject.members.length + 1} members</span>
        </div>
      </div>
    </div>
  )
}
