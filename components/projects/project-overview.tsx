"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Calendar, CheckCircle2, Clock, AlertTriangle, TrendingUp } from "lucide-react"

interface ProjectOverviewProps {
  projectId: string
}

export function ProjectOverview({ projectId }: ProjectOverviewProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Progress Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">65%</div>
          <Progress value={65} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-2">13 of 20 tasks completed</p>
        </CardContent>
      </Card>

      {/* Tasks Summary */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Tasks Summary</CardTitle>
          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Completed</span>
              <Badge variant="default">13</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">In Progress</span>
              <Badge variant="secondary">4</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">To Do</span>
              <Badge variant="outline">3</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Timeline</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Started</span>
              <span className="text-sm text-muted-foreground">Jan 10, 2024</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Due Date</span>
              <span className="text-sm text-muted-foreground">Feb 15, 2024</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Days Left</span>
              <Badge variant="outline">12 days</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="md:col-span-2 lg:col-span-3">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates and changes in this project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                action: "Task completed",
                description: "Homepage wireframes finished by Sarah Wilson",
                time: "2 hours ago",
                icon: CheckCircle2,
                color: "text-green-500",
              },
              {
                action: "Task assigned",
                description: "API integration assigned to Mike Johnson",
                time: "4 hours ago",
                icon: Clock,
                color: "text-blue-500",
              },
              {
                action: "Deadline updated",
                description: "Project deadline extended to Feb 15",
                time: "1 day ago",
                icon: Calendar,
                color: "text-orange-500",
              },
              {
                action: "Issue reported",
                description: "Design review feedback needs attention",
                time: "2 days ago",
                icon: AlertTriangle,
                color: "text-red-500",
              },
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <activity.icon className={`h-4 w-4 mt-0.5 ${activity.color}`} />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
