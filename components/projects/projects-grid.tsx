"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Calendar, Users, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"

const mockProjects = [
  {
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
    createdAt: "2024-01-10",
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Native iOS and Android application for customer engagement",
    status: "planning",
    priority: "medium",
    progress: 15,
    dueDate: "2024-03-30",
    owner: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    members: [
      { name: "John Doe", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Alex Chen", avatar: "/placeholder.svg?height=24&width=24" },
    ],
    tasksCompleted: 3,
    totalTasks: 18,
    createdAt: "2024-01-25",
  },
  {
    id: "3",
    name: "Marketing Campaign Q1",
    description: "Digital marketing initiative for Q1 product launch",
    status: "completed",
    priority: "high",
    progress: 100,
    dueDate: "2024-01-31",
    owner: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    members: [
      { name: "Mike Johnson", avatar: "/placeholder.svg?height=24&width=24" },
      { name: "Sarah Wilson", avatar: "/placeholder.svg?height=24&width=24" },
    ],
    tasksCompleted: 12,
    totalTasks: 12,
    createdAt: "2023-12-15",
  },
  {
    id: "4",
    name: "API Integration",
    description: "Integration with third-party services and internal APIs",
    status: "on-hold",
    priority: "low",
    progress: 30,
    dueDate: "2024-04-15",
    owner: {
      name: "Alex Chen",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    members: [{ name: "John Doe", avatar: "/placeholder.svg?height=24&width=24" }],
    tasksCompleted: 4,
    totalTasks: 14,
    createdAt: "2024-02-01",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle2 className="h-4 w-4 text-green-500" />
    case "in-progress":
      return <Clock className="h-4 w-4 text-blue-500" />
    case "on-hold":
      return <AlertCircle className="h-4 w-4 text-yellow-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "default"
    case "in-progress":
      return "secondary"
    case "on-hold":
      return "outline"
    default:
      return "outline"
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

export function ProjectsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {mockProjects.map((project) => (
        <Card key={project.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
            <div className="space-y-1">
              <CardTitle className="text-base">
                <Link href={`/dashboard/projects/${project.id}`} className="hover:underline">
                  {project.name}
                </Link>
              </CardTitle>
              <div className="flex items-center space-x-2">
                {getStatusIcon(project.status)}
                <Badge variant={getStatusColor(project.status) as any}>{project.status.replace("-", " ")}</Badge>
                <Badge variant={getPriorityColor(project.priority) as any}>{project.priority}</Badge>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Edit Project</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Archive</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>

          <CardContent className="space-y-4">
            <CardDescription className="line-clamp-2">{project.description}</CardDescription>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span>
                  {project.tasksCompleted}/{project.totalTasks} tasks
                </span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={project.owner.avatar || "/placeholder.svg"} alt={project.owner.name} />
                  <AvatarFallback className="text-xs">
                    {project.owner.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">Owner</span>
              </div>

              <div className="flex items-center space-x-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{project.members.length + 1}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>Due {project.dueDate}</span>
              </div>
              <div className="flex -space-x-1">
                {project.members.slice(0, 3).map((member, index) => (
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
                {project.members.length > 3 && (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-muted text-xs">
                    +{project.members.length - 3}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
