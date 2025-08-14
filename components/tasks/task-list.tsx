"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Calendar, MoreHorizontal, AlertCircle, CheckCircle2 } from "lucide-react"

const mockTasks = [
  {
    id: "1",
    title: "Set up content management system",
    description: "Configure CMS for easy content updates",
    status: "todo",
    priority: "medium",
    project: "Website Redesign",
    assignee: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    dueDate: "2024-02-01",
    labels: ["backend", "cms"],
  },
  {
    id: "2",
    title: "Create user onboarding flow",
    description: "Design and implement user onboarding experience",
    status: "todo",
    priority: "high",
    project: "Mobile App",
    assignee: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    dueDate: "2024-01-28",
    labels: ["ux", "mobile"],
  },
  {
    id: "3",
    title: "Implement responsive navigation",
    description: "Build mobile-first navigation component with accessibility features",
    status: "in-progress",
    priority: "high",
    project: "Website Redesign",
    assignee: {
      name: "Mike Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    dueDate: "2024-01-25",
    labels: ["frontend", "responsive"],
  },
  {
    id: "4",
    title: "Create homepage wireframes",
    description: "Design initial wireframes for the new homepage layout",
    status: "done",
    priority: "high",
    project: "Website Redesign",
    assignee: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    dueDate: "2024-01-20",
    completedAt: "2024-01-18",
    labels: ["design", "wireframes"],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "done":
      return <CheckCircle2 className="h-4 w-4 text-green-500" />
    case "in-progress":
      return <div className="h-4 w-4 rounded-full bg-blue-500" />
    default:
      return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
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

const isOverdue = (dueDate: string, completedAt?: string) => {
  if (completedAt) return false
  return new Date(dueDate) < new Date()
}

export function TaskList() {
  return (
    <div className="space-y-4">
      {mockTasks.map((task) => (
        <Card key={task.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <Checkbox checked={task.status === "done"} />

              <div className="flex items-center space-x-2">{getStatusIcon(task.status)}</div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium">{task.title}</h3>
                  <Badge variant={getPriorityColor(task.priority) as any} className="text-xs">
                    {task.priority}
                  </Badge>
                  {isOverdue(task.dueDate, task.completedAt) && (
                    <Badge variant="destructive" className="text-xs">
                      <AlertCircle className="mr-1 h-3 w-3" />
                      Overdue
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">{task.description}</p>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{task.project}</span>
                  <div className="flex flex-wrap gap-1">
                    {task.labels.map((label) => (
                      <Badge key={label} variant="outline" className="text-xs">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                    <AvatarFallback className="text-xs">
                      {task.assignee.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">{task.assignee.name}</span>
                </div>

                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{task.completedAt ? `Done ${task.completedAt}` : task.dueDate}</span>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit Task</DropdownMenuItem>
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuItem>Move to Project</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
