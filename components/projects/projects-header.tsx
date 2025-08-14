"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import { useState } from "react"
import { CreateProjectDialog } from "./create-project-dialog"
import { AdvancedFilters } from "@/components/search/advanced-filters"

export function ProjectsHeader() {
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const handleFiltersChange = (filters: any) => {
    console.log("Project filters changed:", filters)
    // Here you would typically update your project list based on the filters
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Manage and track your team projects</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="Search projects..." className="pl-10 w-64" />
          </div>
          <AdvancedFilters onFiltersChange={handleFiltersChange} />
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      <CreateProjectDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </>
  )
}
