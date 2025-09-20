"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TreePine, BarChart3, FileText, Map, Users, Settings, LogOut, Bell, Search, User } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

interface DashboardLayoutProps {
  children: React.ReactNode
  userRole: "ministry" | "district" | "ngo" | "admin"
  userName: string
}

export function DashboardLayout({ children, userRole, userName }: DashboardLayoutProps) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New claim submitted",
      message: "FRA/MP/BPL/2024/001241 requires review",
      time: "5 min ago",
      unread: true,
    },
    {
      id: 2,
      title: "Verification completed",
      message: "Khajuri Kalan site verification done",
      time: "2 hours ago",
      unread: true,
    },
    { id: 3, title: "Policy update", message: "New CFR guidelines published", time: "1 day ago", unread: false },
  ])
  const [showProfile, setShowProfile] = useState(false)
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  const handleNotificationClick = (notificationId: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, unread: false } : notif)))
  }

  const handleProfileClick = () => {
    setShowProfile(true)
    // Navigate to profile page
    window.location.href = `/dashboard/profile`
  }

  const unreadCount = notifications.filter((n) => n.unread).length

  const getNavigationItems = () => {
    const baseItems = [
      { title: "Dashboard", icon: BarChart3, href: `/dashboard/${userRole}` },
      { title: "Claims", icon: FileText, href: `/dashboard/claims` },
      { title: "FRA Atlas", icon: Map, href: `/dashboard/${userRole}/atlas` },
    ]

    const roleSpecificItems = {
      ministry: [
        { title: "Analytics", icon: BarChart3, href: `/dashboard/ministry/analytics` },
        { title: "Policy DSS", icon: Settings, href: `/dashboard/policy` },
      ],
      district: [
        { title: "Verification", icon: FileText, href: `/dashboard/district/verification` },
        { title: "Reports", icon: BarChart3, href: `/dashboard/district/reports` },
      ],
      ngo: [
        { title: "Submit Claims", icon: FileText, href: `/dashboard/ngo/submit` },
        { title: "My Villages", icon: Users, href: `/dashboard/ngo/villages` },
      ],
      admin: [
        { title: "User Management", icon: Users, href: `/dashboard/admin/users` },
        { title: "System Config", icon: Settings, href: `/dashboard/admin/config` },
      ],
    }

    return [...baseItems, ...roleSpecificItems[userRole]]
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        {/* Sidebar */}
        <Sidebar className="border-r bg-sidebar">
          <SidebarHeader className="border-b p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <TreePine className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-lg font-bold">FRA Portal</h2>
                <p className="text-xs text-muted-foreground capitalize">{userRole} Dashboard</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarMenu>
              {getNavigationItems().map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a
                      href={item.href}
                      className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-sidebar-accent"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b bg-background px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <SidebarTrigger />
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search claims, villages, or beneficiaries..."
                    className="pl-10 pr-4 py-2 w-80 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="h-4 w-4" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                          {unreadCount}
                        </span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0" align="end">
                    <div className="p-4 border-b">
                      <h3 className="font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b cursor-pointer hover:bg-muted/50 ${
                            notification.unread ? "bg-blue-50" : ""
                          }`}
                          onClick={() => handleNotificationClick(notification.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-sm">{notification.title}</p>
                              <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                              <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                            </div>
                            {notification.unread && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1"></div>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-2 border-t">
                      <Button variant="ghost" size="sm" className="w-full">
                        View all notifications
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {userName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem onClick={handleProfileClick}>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-6 bg-muted/30">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  )
}
