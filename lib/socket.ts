// Mock Socket.io implementation for browser environment
// In a real application, this would connect to an actual Socket.io server

export interface SocketEvent {
  type: string
  data: any
  timestamp: number
  userId?: string
}

export interface User {
  id: string
  name: string
  avatar?: string
  status: "online" | "away" | "offline"
}

class MockSocket {
  private listeners: { [key: string]: Function[] } = {}
  private connected = false
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectInterval = 1000

  constructor() {
    // Simulate connection after a short delay
    setTimeout(() => {
      this.connected = true
      this.emit("connect")
      this.startMockEvents()
    }, 1000)
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)
  }

  off(event: string, callback: Function) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback)
    }
  }

  emit(event: string, data?: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => callback(data))
    }
  }

  disconnect() {
    this.connected = false
    this.emit("disconnect")
  }

  connect() {
    if (!this.connected) {
      setTimeout(() => {
        this.connected = true
        this.emit("connect")
      }, this.reconnectInterval)
    }
  }

  // Simulate real-time events for demo purposes
  private startMockEvents() {
    // Simulate task updates every 10-30 seconds
    setInterval(() => {
      if (this.connected && Math.random() > 0.7) {
        this.simulateTaskUpdate()
      }
    }, 15000)

    // Simulate user presence updates
    setInterval(() => {
      if (this.connected && Math.random() > 0.8) {
        this.simulateUserPresence()
      }
    }, 20000)

    // Simulate notifications
    setInterval(() => {
      if (this.connected && Math.random() > 0.85) {
        this.simulateNotification()
      }
    }, 25000)
  }

  private simulateTaskUpdate() {
    const updates = [
      {
        type: "task_updated",
        data: {
          taskId: "1",
          title: "Set up content management system",
          status: "in-progress",
          updatedBy: "John Doe",
          timestamp: Date.now(),
        },
      },
      {
        type: "task_created",
        data: {
          taskId: Math.random().toString(36).substr(2, 9),
          title: "Review API documentation",
          project: "Mobile App",
          assignee: "Sarah Wilson",
          priority: "medium",
          createdBy: "Mike Johnson",
          timestamp: Date.now(),
        },
      },
      {
        type: "task_completed",
        data: {
          taskId: "3",
          title: "Implement responsive navigation",
          completedBy: "Mike Johnson",
          timestamp: Date.now(),
        },
      },
    ]

    const randomUpdate = updates[Math.floor(Math.random() * updates.length)]
    this.emit("task_update", randomUpdate)
  }

  private simulateUserPresence() {
    const users = ["John Doe", "Sarah Wilson", "Mike Johnson", "Emily Davis"]
    const statuses = ["online", "away", "offline"]

    const user = users[Math.floor(Math.random() * users.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]

    this.emit("user_presence", {
      type: "presence_update",
      data: {
        userId: user.toLowerCase().replace(" ", "_"),
        name: user,
        status,
        timestamp: Date.now(),
      },
    })
  }

  private simulateNotification() {
    const notifications = [
      {
        type: "task_assigned",
        title: "New task assigned",
        message: 'You have been assigned to "Update user interface"',
        priority: "medium",
      },
      {
        type: "project_update",
        title: "Project deadline updated",
        message: "Website Redesign deadline has been extended to Feb 20",
        priority: "low",
      },
      {
        type: "comment_added",
        title: "New comment",
        message: 'Sarah Wilson commented on "Homepage wireframes"',
        priority: "low",
      },
    ]

    const notification = notifications[Math.floor(Math.random() * notifications.length)]
    this.emit("notification", {
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      read: false,
    })
  }
}

// Singleton socket instance
let socketInstance: MockSocket | null = null

export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = new MockSocket()
  }
  return socketInstance
}

export const disconnectSocket = () => {
  if (socketInstance) {
    socketInstance.disconnect()
    socketInstance = null
  }
}
