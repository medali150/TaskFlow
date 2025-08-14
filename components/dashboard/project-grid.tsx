import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Users, Calendar } from "lucide-react"

const mockProjects = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Complete overhaul of company website",
    status: "In Progress",
    members: 5,
    dueDate: "2024-02-15",
    tasksCompleted: 12,
    totalTasks: 20,
  },
  {
    id: 2,
    name: "Mobile App Development",
    description: "Native iOS and Android application",
    status: "Planning",
    members: 3,
    dueDate: "2024-03-30",
    tasksCompleted: 2,
    totalTasks: 15,
  },
  {
    id: 3,
    name: "Marketing Campaign",
    description: "Q1 digital marketing initiative",
    status: "Completed",
    members: 4,
    dueDate: "2024-01-31",
    tasksCompleted: 8,
    totalTasks: 8,
  },
]

export function ProjectGrid() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Your Projects</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {mockProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base">{project.name}</CardTitle>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">{project.description}</CardDescription>

              <div className="flex items-center justify-between mb-3">
                <Badge
                  variant={
                    project.status === "Completed"
                      ? "default"
                      : project.status === "In Progress"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {project.status}
                </Badge>
                <div className="text-sm text-muted-foreground">
                  {project.tasksCompleted}/{project.totalTasks} tasks
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Users className="mr-1 h-3 w-3" />
                  {project.members} members
                </div>
                <div className="flex items-center">
                  <Calendar className="mr-1 h-3 w-3" />
                  {project.dueDate}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
