"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Calendar, MoreHorizontal, AlertCircle } from "lucide-react"
import { useState } from "react"
import { TaskDetailDialog } from "./task-detail-dialog"

interface TaskCardProps {
  task: {
    id: string
    title: string
    description: string
    priority: string
    project: string
    assignee: {
      name: string
      avatar: string
    }
    dueDate: string
    completedAt?: string
    labels: string[]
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

export function TaskCard({ task }: TaskCardProps) {
  const [showDetailDialog, setShowDetailDialog] = useState(false)

  return (
    <>
      <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setShowDetailDialog(true)}>
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-sm font-medium line-clamp-2">{task.title}</CardTitle>
            <div className="flex items-center space-x-1">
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
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit Task</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Move to Project</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>

        <CardContent className="space-y-3">
          <CardDescription className="text-xs line-clamp-2">{task.description}</CardDescription>

          <div className="flex flex-wrap gap-1">
            {task.labels.map((label) => (
              <Badge key={label} variant="outline" className="text-xs">
                {label}
              </Badge>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src={task.assignee.avatar || "/placeholder.svg"} alt={task.assignee.name} />
                <AvatarFallback className="text-xs">
                  {task.assignee.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{task.assignee.name}</span>
            </div>

            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{task.completedAt ? `Done ${task.completedAt}` : task.dueDate}</span>
            </div>
          </div>

          <div className="text-xs text-muted-foreground">{task.project}</div>
        </CardContent>
      </Card>

      <TaskDetailDialog task={task} open={showDetailDialog} onOpenChange={setShowDetailDialog} />
    </>
  )
}
