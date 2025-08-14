export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "member"
  avatar?: string
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Mock authentication - in real app this would connect to your backend
export const authService = {
  async login(email: string, password: string): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock user data
    const user: User = {
      id: "1",
      name: "John Doe",
      email: email,
      role: email.includes("admin") ? "admin" : "member",
    }

    // Store in localStorage (in real app, handle JWT tokens properly)
    localStorage.setItem("auth_user", JSON.stringify(user))
    localStorage.setItem("auth_token", "mock_jwt_token")

    return user
  },

  async signup(name: string, email: string, password: string, role: "admin" | "member"): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
    }

    localStorage.setItem("auth_user", JSON.stringify(user))
    localStorage.setItem("auth_token", "mock_jwt_token")

    return user
  },

  async logout(): Promise<void> {
    localStorage.removeItem("auth_user")
    localStorage.removeItem("auth_token")
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null

    const userStr = localStorage.getItem("auth_user")
    const token = localStorage.getItem("auth_token")

    if (!userStr || !token) return null

    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  },

  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false
    return !!localStorage.getItem("auth_token")
  },
}
