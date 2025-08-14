"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Send, Paperclip, Smile, MoreHorizontal, Reply, ThumbsUp } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface Message {
  id: string
  user: {
    name: string
    avatar: string
  }
  content: string
  timestamp: number
  reactions?: { emoji: string; count: number; users: string[] }[]
  attachments?: { name: string; url: string; type: string }[]
  replyTo?: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    user: {
      name: "John Doe",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    content: "Good morning team! Let's discuss the progress on our current projects.",
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    reactions: [
      { emoji: "👍", count: 3, users: ["Sarah Wilson", "Mike Johnson", "Emily Davis"] },
      { emoji: "☕", count: 1, users: ["Sarah Wilson"] },
    ],
  },
  {
    id: "2",
    user: {
      name: "Sarah Wilson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    content: "The website redesign is going well. I've completed the wireframes and they're ready for review.",
    timestamp: Date.now() - 1000 * 60 * 60, // 1 hour ago
    attachments: [
      { name: "wireframes-v2.pdf", url: "#", type: "pdf" },
      { name: "homepage-mockup.png", url: "#", type: "image" },
    ],
  },
  {
    id: "3",
    user: {
      name: "Mike Johnson",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    content: "Great work Sarah! I'll review them this afternoon. The mobile app API integration is also complete.",
    timestamp: Date.now() - 1000 * 60 * 30, // 30 minutes ago
    replyTo: "2",
  },
  {
    id: "4",
    user: {
      name: "Emily Davis",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    content: "Perfect timing! I can start working on the frontend implementation once the designs are approved.",
    timestamp: Date.now() - 1000 * 60 * 10, // 10 minutes ago
    reactions: [{ emoji: "🚀", count: 2, users: ["John Doe", "Sarah Wilson"] }],
  },
]

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: Date.now().toString(),
        user: {
          name: "You",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        content: newMessage,
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, message])
      setNewMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const addReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId) {
          const reactions = msg.reactions || []
          const existingReaction = reactions.find((r) => r.emoji === emoji)

          if (existingReaction) {
            return {
              ...msg,
              reactions: reactions.map((r) =>
                r.emoji === emoji ? { ...r, count: r.count + 1, users: [...r.users, "You"] } : r,
              ),
            }
          } else {
            return {
              ...msg,
              reactions: [...reactions, { emoji, count: 1, users: ["You"] }],
            }
          }
        }
        return msg
      }),
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="group flex items-start space-x-3 hover:bg-muted/50 p-2 rounded-lg">
              <Avatar className="h-8 w-8">
                <AvatarImage src={message.user.avatar || "/placeholder.svg"} alt={message.user.name} />
                <AvatarFallback className="text-xs">
                  {message.user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{message.user.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                  </span>
                </div>

                {message.replyTo && (
                  <div className="text-xs text-muted-foreground border-l-2 border-muted pl-2 mb-1">
                    Replying to previous message
                  </div>
                )}

                <p className="text-sm">{message.content}</p>

                {message.attachments && (
                  <div className="space-y-2 mt-2">
                    {message.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 border rounded bg-muted/50">
                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{attachment.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {attachment.type.toUpperCase()}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}

                {message.reactions && message.reactions.length > 0 && (
                  <div className="flex items-center space-x-1 mt-2">
                    {message.reactions.map((reaction, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="h-6 px-2 text-xs bg-transparent"
                        onClick={() => addReaction(message.id, reaction.emoji)}
                      >
                        {reaction.emoji} {reaction.count}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => addReaction(message.id, "👍")}>
                      <ThumbsUp className="mr-2 h-4 w-4" />
                      Add Reaction
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Reply className="mr-2 h-4 w-4" />
                      Reply
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        {isTyping && (
          <div className="flex items-center space-x-2 p-2 text-sm text-muted-foreground">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
              <div
                className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              />
              <div
                className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              />
            </div>
            <span>Someone is typing...</span>
          </div>
        )}
      </ScrollArea>

      {/* Message Input */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-4 w-4" />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <Smile className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
