import { TasksHeader } from "@/components/tasks/tasks-header"
import { TaskFilters } from "@/components/tasks/task-filters"
import { TaskBoard } from "@/components/tasks/task-board"
import { TaskList } from "@/components/tasks/task-list"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TasksPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <TasksHeader />
      <TaskFilters />

      <Tabs defaultValue="board" className="space-y-6">
        <TabsList>
          <TabsTrigger value="board">Board View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="board" className="space-y-6">
          <TaskBoard />
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          <TaskList />
        </TabsContent>
      </Tabs>
    </div>
  )
}
