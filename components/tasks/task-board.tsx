"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TaskCard } from "./task-card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const mockTasks = {
  todo: [
    {
      id: "1",
      title: "Set up content management system",
      description: "Configure CMS for easy content updates",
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
      priority: "high",
      project: "Mobile App",
      assignee: {
        name: "Sarah Wilson",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      dueDate: "2024-01-28",
      labels: ["ux", "mobile"],
    },
  ],
  "in-progress": [
    {
      id: "3",
      title: "Implement responsive navigation",
      description: "Build mobile-first navigation component with accessibility features",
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
      title: "API integration testing",
      description: "Test all API endpoints and error handling",
      priority: "medium",
      project: "Mobile App",
      assignee: {
        name: "Emily Davis",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      dueDate: "2024-01-30",
      labels: ["api", "testing"],
    },
  ],
  done: [
    {
      id: "5",
      title: "Create homepage wireframes",
      description: "Design initial wireframes for the new homepage layout",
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
    {
      id: "6",
      title: "Set up development environment",
      description: "Configure development tools and CI/CD pipeline",
      priority: "medium",
      project: "Mobile App",
      assignee: {
        name: "John Doe",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      dueDate: "2024-01-15",
      completedAt: "2024-01-14",
      labels: ["devops", "setup"],
    },
  ],
}

const columns = [
  { id: "todo", title: "To Do", tasks: mockTasks.todo },
  { id: "in-progress", title: "In Progress", tasks: mockTasks["in-progress"] },
  { id: "done", title: "Done", tasks: mockTasks.done },
]

export function TaskBoard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((column) => (
        <Card key={column.id} className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-sm font-medium">
              {column.title} ({column.tasks.length})
            </CardTitle>
            <Button variant="ghost" size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 space-y-3">
            {column.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
