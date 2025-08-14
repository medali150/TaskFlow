import { ProjectHeader } from "@/components/projects/project-header"
import { ProjectOverview } from "@/components/projects/project-overview"
import { ProjectTasks } from "@/components/projects/project-tasks"
import { ProjectMembers } from "@/components/projects/project-members"
import { ProjectActivity } from "@/components/projects/project-activity"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex-1 space-y-6 p-6">
      <ProjectHeader projectId={params.id} />

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <ProjectOverview projectId={params.id} />
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          <ProjectTasks projectId={params.id} />
        </TabsContent>

        <TabsContent value="members" className="space-y-6">
          <ProjectMembers projectId={params.id} />
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <ProjectActivity projectId={params.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
