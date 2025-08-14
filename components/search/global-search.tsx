"use client"

import { useState, useEffect } from "react"
import { Search, Clock, Users, FolderOpen, CheckSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

interface SearchResult {
  id: string
  type: "project" | "task" | "user" | "chat"
  title: string
  description?: string
  metadata?: string
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "High priority tasks",
    "Project Alpha",
    "Overdue items",
  ])

  // Mock search results
  const mockResults: SearchResult[] = [
    {
      id: "1",
      type: "project",
      title: "Project Alpha",
      description: "Main development project",
      metadata: "12 tasks • 5 members",
    },
    {
      id: "2",
      type: "task",
      title: "Implement user authentication",
      description: "Add login and signup functionality",
      metadata: "High priority • Due tomorrow",
    },
    {
      id: "3",
      type: "user",
      title: "Sarah Johnson",
      description: "Frontend Developer",
      metadata: "Online • 8 active tasks",
    },
    {
      id: "4",
      type: "chat",
      title: "Design Team Discussion",
      description: 'Latest message: "The mockups look great!"',
      metadata: "2 hours ago",
    },
  ]

  useEffect(() => {
    if (query.length > 0) {
      // Simulate search delay
      const timer = setTimeout(() => {
        setResults(
          mockResults.filter(
            (item) =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              item.description?.toLowerCase().includes(query.toLowerCase()),
          ),
        )
      }, 200)
      return () => clearTimeout(timer)
    } else {
      setResults([])
    }
  }, [query])

  const getIcon = (type: string) => {
    switch (type) {
      case "project":
        return <FolderOpen className="h-4 w-4" />
      case "task":
        return <CheckSquare className="h-4 w-4" />
      case "user":
        return <Users className="h-4 w-4" />
      case "chat":
        return <Clock className="h-4 w-4" />
      default:
        return <Search className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "project":
        return "bg-blue-100 text-blue-800"
      case "task":
        return "bg-green-100 text-green-800"
      case "user":
        return "bg-purple-100 text-purple-800"
      case "chat":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start text-muted-foreground bg-transparent">
          <Search className="mr-2 h-4 w-4" />
          Search projects, tasks, people...
          <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl p-0">
        <DialogHeader className="px-6 pt-6 pb-0">
          <DialogTitle>Search Everything</DialogTitle>
        </DialogHeader>
        <Command className="rounded-lg border-0 shadow-none">
          <CommandInput placeholder="Search projects, tasks, people..." value={query} onValueChange={setQuery} />
          <CommandList className="max-h-96">
            {query.length === 0 && (
              <CommandGroup heading="Recent Searches">
                {recentSearches.map((search, index) => (
                  <CommandItem key={index} onSelect={() => setQuery(search)}>
                    <Clock className="mr-2 h-4 w-4" />
                    {search}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            {query.length > 0 && results.length === 0 && <CommandEmpty>No results found for "{query}"</CommandEmpty>}

            {results.length > 0 && (
              <CommandGroup heading="Results">
                {results.map((result) => (
                  <CommandItem key={result.id} className="flex items-start gap-3 p-3">
                    <div className="flex items-center gap-2">
                      {getIcon(result.type)}
                      <Badge variant="secondary" className={getTypeColor(result.type)}>
                        {result.type}
                      </Badge>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{result.title}</div>
                      {result.description && <div className="text-sm text-muted-foreground">{result.description}</div>}
                      {result.metadata && <div className="text-xs text-muted-foreground mt-1">{result.metadata}</div>}
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
