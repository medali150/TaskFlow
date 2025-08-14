"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FileText, Image, Download, Share, MoreHorizontal, Upload, Folder } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const mockFiles = [
  {
    id: "1",
    name: "Project Requirements.pdf",
    type: "pdf",
    size: "2.4 MB",
    uploadedBy: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    uploadedAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    project: "Website Redesign",
  },
  {
    id: "2",
    name: "Homepage Mockup.png",
    type: "image",
    size: "1.8 MB",
    uploadedBy: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    uploadedAt: Date.now() - 1000 * 60 * 60 * 4, // 4 hours ago
    project: "Website Redesign",
  },
  {
    id: "3",
    name: "API Documentation.docx",
    type: "document",
    size: "856 KB",
    uploadedBy: {
      name: "Mike Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    uploadedAt: Date.now() - 1000 * 60 * 60 * 24, // 1 day ago
    project: "Mobile App",
  },
  {
    id: "4",
    name: "User Research Data.xlsx",
    type: "spreadsheet",
    size: "3.2 MB",
    uploadedBy: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    uploadedAt: Date.now() - 1000 * 60 * 60 * 48, // 2 days ago
    project: "Marketing Campaign",
  },
]

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
    case "document":
      return <FileText className="h-4 w-4 text-red-500" />
    case "image":
      return <Image className="h-4 w-4 text-green-500" />
    case "spreadsheet":
      return <FileText className="h-4 w-4 text-blue-500" />
    default:
      return <FileText className="h-4 w-4 text-gray-500" />
  }
}

export function FileSharing() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="flex items-center">
            <Folder className="mr-2 h-5 w-5" />
            Shared Files
          </CardTitle>
          <CardDescription>Recent files shared by the team</CardDescription>
        </div>
        <Button size="sm">
          <Upload className="mr-2 h-4 w-4" />
          Upload
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {mockFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-2 border rounded-lg hover:bg-muted/50">
                <div className="flex items-center space-x-3">
                  {getFileIcon(file.type)}
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium">{file.name}</h4>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>{file.size}</span>
                      <span>•</span>
                      <Badge variant="outline" className="text-xs">
                        {file.project}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-4 w-4">
                        <AvatarImage src={file.uploadedBy.avatar || "/placeholder.svg"} alt={file.uploadedBy.name} />
                        <AvatarFallback className="text-xs">
                          {file.uploadedBy.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">
                        {file.uploadedBy.name} • {formatDistanceToNow(new Date(file.uploadedAt), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Share className="mr-2 h-4 w-4" />
                      Share Link
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
