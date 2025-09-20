"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  username: string
  role: "ministry" | "district" | "ngo" | "admin"
  name: string
  jurisdiction?: string
  permissions: string[]
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<{ success: boolean; message: string }>
  logout: () => void
  isLoading: boolean
}

interface RegisterData {
  username: string
  password: string
  confirmPassword: string
  name: string
  email: string
  role: string
  organization?: string
  jurisdiction?: string
  employeeId?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("fra-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    // Demo user login
    if (username === "demo" && password === "demo123") {
      const mockUser: User = {
        id: "1",
        username,
        role: "ministry",
        name: "Demo Ministry User",
        jurisdiction: undefined,
        permissions: getPermissionsByRole("ministry"),
      }

      setUser(mockUser)
      localStorage.setItem("fra-user", JSON.stringify(mockUser))
      return true
    }

    // Check registered users
    const registeredUsers = JSON.parse(localStorage.getItem("fra-registered-users") || "[]")
    const foundUser = registeredUsers.find((u: any) => u.username === username && u.password === password)

    if (foundUser) {
      const user: User = {
        id: foundUser.id,
        username: foundUser.username,
        role: foundUser.role,
        name: foundUser.name,
        jurisdiction: foundUser.jurisdiction,
        permissions: getPermissionsByRole(foundUser.role),
      }

      setUser(user)
      localStorage.setItem("fra-user", JSON.stringify(user))
      return true
    }

    return false
  }

  const register = async (userData: RegisterData): Promise<{ success: boolean; message: string }> => {
    // Validation
    if (userData.password !== userData.confirmPassword) {
      return { success: false, message: "Passwords do not match" }
    }

    if (userData.password.length < 6) {
      return { success: false, message: "Password must be at least 6 characters long" }
    }

    // Check if username already exists
    const registeredUsers = JSON.parse(localStorage.getItem("fra-registered-users") || "[]")
    const existingUser = registeredUsers.find((u: any) => u.username === userData.username)

    if (existingUser) {
      return { success: false, message: "Username already exists" }
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username: userData.username,
      password: userData.password,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      organization: userData.organization,
      jurisdiction: userData.jurisdiction,
      employeeId: userData.employeeId,
      createdAt: new Date().toISOString(),
    }

    // Save to localStorage (in real app, this would be an API call)
    registeredUsers.push(newUser)
    localStorage.setItem("fra-registered-users", JSON.stringify(registeredUsers))

    return { success: true, message: "Registration successful! You can now login." }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("fra-user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

function getPermissionsByRole(role: User["role"]): string[] {
  const permissions = {
    ministry: ["view_all_claims", "view_analytics", "export_data", "manage_policies"],
    district: ["view_local_claims", "verify_claims", "approve_claims", "view_local_analytics"],
    ngo: ["submit_claims", "view_own_claims", "upload_documents"],
    admin: ["manage_users", "system_config", "view_all_data", "manage_integrations"],
  }
  return permissions[role] || []
}
