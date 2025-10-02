"use client"

import { useState } from "react"
import { Search, Menu, Bell, ChevronDown, User } from "lucide-react"
import { useSidebar } from "./SidebarProvider"
import { useAuth } from "@/hooks/useAuth"

export function AdminHeader() {
  const { toggleSidebar, setIsMobileOpen } = useSidebar()
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")

  // Générer l'initiale pour l'avatar
  const getInitial = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase()
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase()
    }
    return "A"
  }

  // Générer le nom d'affichage
  const getDisplayName = () => {
    if (user?.name && user.name !== "Utilisateur" && user.name !== user?.email) {
      return user.name
    }
    if (user?.email) {
      return user.email
    }
    return "Admin"
  }


  return (
    <header className="border-b border-gray-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Menu + Search */}
        <div className="flex flex-1 items-center space-x-4">
          {/* Menu hamburger */}
          <button onClick={() => setIsMobileOpen(true)} className="rounded-lg p-2 transition-colors hover:bg-gray-100 lg:hidden">
            <Menu className="h-5 w-5 text-gray-600" />
          </button>

          {/* Search bar */}
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <input
              type="text"
              placeholder="Recherche"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 transition-colors focus:border-transparent focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>


        {/* Right side - Notifications + Profile */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative rounded-lg p-2 transition-colors hover:bg-gray-100">
            <Bell className="h-5 w-5 text-gray-600" />
          </button>

          {/* Profile */}
          <div className="flex cursor-pointer items-center space-x-3 rounded-lg p-2 transition-colors hover:bg-gray-50">
            {/* Avatar */}
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500">
              <span className="text-sm font-medium text-white">{getInitial()}</span>
            </div>

            {/* User info */}
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{getDisplayName()}</p>
              <p className="text-xs text-gray-500">{user?.role === 'admin' ? 'Admin' : 'Utilisateur'}</p>
            </div>

            {/* Dropdown arrow */}
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      </div>

    </header>
  )
}
