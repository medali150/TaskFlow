import { ProjectsHeader } from "@/components/projects/projects-header"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { ProjectFilters } from "@/components/projects/project-filters"

export default function ProjectsPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      <ProjectsHeader />
      <ProjectFilters />
      <ProjectsGrid />
    </div>
  )
}
