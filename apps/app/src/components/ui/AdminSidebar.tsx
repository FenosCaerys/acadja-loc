"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  BarChart3,
  Map,
  Fish,
  HelpCircle,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useSidebar } from "./SidebarProvider"

type AdminTabType =
  | "tableau-de-bord"
  | "akadja"
  | "cartographie"
  | "aide"
  | "parametres"

interface AdminSidebarProps {
  activeTab: AdminTabType
}

export function AdminSidebar({ activeTab }: AdminSidebarProps) {
  const router = useRouter()
  const { logout } = useAuth()
  const { isCollapsed, toggleSidebar, isMobileOpen, setIsMobileOpen } = useSidebar()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleTabChange = (tab: AdminTabType) => {
    const routes = {
      "tableau-de-bord": "/fr/admin/tableau-de-bord",
      akadja: "/fr/admin/akadja",
      cartographie: "/fr/admin/cartographie",
      aide: "/fr/admin/aide",
      parametres: "/fr/admin/parametres",
    }
    router.push(routes[tab])
  }

  const handleLogout = () => {
    logout()
  }

  const navItems = [
    {
      id: "akadja" as AdminTabType,
      label: "Gestion Akadja",
      icon: Fish,
    },
    {
      id: "cartographie" as AdminTabType,
      label: "Cartographie",
      icon: Map,
    },
  ]

  const bottomNavItems = [
    {
      id: "parametres" as AdminTabType,
      label: "Paramètres",
      icon: Settings,
    },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 z-50 h-full border-r border-gray-200 bg-white transition-all duration-300 ${
          isMobile 
            ? `w-64 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}` 
            : `${isCollapsed ? "w-24" : "w-64"}`
        }`}
      >
      <div className="flex h-full flex-col">
        {/* Header avec bouton toggle */}
        <div className="border-b border-gray-100 p-6">
          <div className="mb-2 flex items-center justify-between">
            {(!isCollapsed || isMobile) && <h1 className="text-xl font-bold text-black">Gestion-Akadja Admin</h1>}
            <button 
              onClick={isMobile ? () => setIsMobileOpen(false) : toggleSidebar} 
              className="rounded-lg p-2 transition-colors hover:bg-gray-100"
            >
              {isMobile ? (
                <X className="h-5 w-5 text-gray-600" />
              ) : isCollapsed ? (
                <ChevronRight className="h-5 w-5 text-gray-600" />
              ) : (
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>
          {(!isCollapsed || isMobile) && <p className="text-sm text-gray-500">Administration</p>}
        </div>

        {/* Navigation principale */}
        <div className="flex-1 p-6">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    handleTabChange(item.id)
                    if (isMobile) setIsMobileOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                    isActive ? "bg-blue-50 font-medium text-blue-600" : "text-gray-600 hover:bg-gray-50"
                  }`}
                  title={isCollapsed && !isMobile ? item.label : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {(!isCollapsed || isMobile) && <span className="truncate">{item.label}</span>}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Navigation du bas */}
        <div className="border-t border-gray-100 p-6">
          <nav className="space-y-2">
            {bottomNavItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    handleTabChange(item.id)
                    if (isMobile) setIsMobileOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
                    isActive ? "bg-blue-50 font-medium text-blue-600" : "text-gray-600 hover:bg-gray-50"
                  }`}
                  title={isCollapsed && !isMobile ? item.label : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {(!isCollapsed || isMobile) && <span className="truncate">{item.label}</span>}
                </button>
              )
            })}

            {/* Bouton de déconnexion */}
            <button
              onClick={() => {
                handleLogout()
                if (isMobile) setIsMobileOpen(false)
              }}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-left text-red-600 transition-colors hover:bg-red-50"
              title={isCollapsed && !isMobile ? "Déconnexion" : undefined}
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {(!isCollapsed || isMobile) && <span className="truncate">Déconnexion</span>}
            </button>
          </nav>
        </div>
      </div>
      </div>
    </>
  )
}
