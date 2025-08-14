"use client"

import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff } from "lucide-react"
import { useSocket } from "@/contexts/socket-context"

export function ConnectionStatus() {
  const { isConnected } = useSocket()

  return (
    <Badge variant={isConnected ? "default" : "destructive"} className="flex items-center space-x-1">
      {isConnected ? (
        <>
          <Wifi className="h-3 w-3" />
          <span>Connected</span>
        </>
      ) : (
        <>
          <WifiOff className="h-3 w-3" />
          <span>Disconnected</span>
        </>
      )}
    </Badge>
  )
}
