"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"
import { Card, CardBody, CardHeader } from "@nextui-org/card"
import { Chip } from "@nextui-org/chip"
import { Spinner } from "@nextui-org/spinner"
import { Progress } from "@nextui-org/progress"
import { Fish, TrendingUp, MapPin, Users, Activity, Calendar, AlertTriangle, CheckCircle, Clock, Waves } from "lucide-react"
import { useAkadjaGeoData } from "@/hooks/useAkadjaGeoData"

interface DashboardStats {
  overview: {
    totalAkadja: number
    activeAkadja: number
    newAkadja: number
    maintenanceAkadja: number
    totalUsers: number
    recentAkadja: number
  }
  byStatus: Record<string, number>
}

export default function TableauDeBordPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  const { data: geoData, loading: geoLoading } = useAkadjaGeoData()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Get auth headers
  const getAuthHeaders = () => {
    const userId = localStorage.getItem("userId")
    const userRole = localStorage.getItem("userRole")
    return {
      "Content-Type": "application/json",
      "x-user-id": userId || "",
      "x-user-role": userRole || "",
    }
  }

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const headers = getAuthHeaders()
        
        const response = await fetch("/api/admin/stats", {
          headers
        })
        const data = await response.json()

        if ((data as any).success) {
          setStats((data as any).data)
        } else {
          setError((data as any).error || "Erreur lors du chargement des statistiques")
        }
      } catch (err) {
        setError("Erreur de connexion")
        console.error("Error fetching stats:", err)
      } finally {
        setLoading(false)
      }
    }

    // Only fetch if user is authenticated
    if (isAuthenticated && user && user.role === "admin") {
      fetchStats()
    }
  }, [isAuthenticated, user])

  // Check authentication
  if (authLoading || loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user || user.role !== "admin") {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Accès non autorisé</h3>
            <p className="text-red-600">Vous devez être connecté en tant qu'administrateur pour accéder à cette page.</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !stats) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Card className="max-w-md">
          <CardBody className="text-center">
            <p className="text-red-600 mb-4">{error || "Erreur inconnue"}</p>
          </CardBody>
        </Card>
      </div>
    )
  }


  const getStatusColor = (status: string) => {
    switch (status) {
      case "NOUVEAU": return "success"
      case "ANCIEN": return "warning"
      case "ACTIF": return "primary"
      case "INACTIF": return "default"
      case "MAINTENANCE": return "danger"
      default: return "default"
    }
  }

  const calculatePercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0
  }

  const activePercentage = calculatePercentage(stats.overview.activeAkadja, stats.overview.totalAkadja)
  const maintenancePercentage = calculatePercentage(stats.overview.maintenanceAkadja, stats.overview.totalAkadja)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Waves className="h-8 w-8 text-blue-600" />
            Tableau de Bord Akadja
          </h1>
          <p className="text-gray-600 mt-2">Gestion et surveillance des pièges à poisson sur le lac</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Dernière mise à jour</p>
          <p className="text-sm font-medium text-gray-900">{new Date().toLocaleString('fr-FR')}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Akadja */}
        <Card className="border-l-4 border-l-blue-500">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Akadja</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.overview.totalAkadja}</p>
                <p className="text-sm text-gray-500 mt-1">Pièges enregistrés</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <Fish className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Active Akadja */}
        <Card className="border-l-4 border-l-green-500">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Akadja Actifs</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.overview.activeAkadja}</p>
                <div className="flex items-center mt-1">
                  <p className="text-sm text-green-600 font-medium">{activePercentage}%</p>
                  <p className="text-sm text-gray-500 ml-1">du total</p>
                </div>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <Progress 
              value={activePercentage} 
              color="success" 
              size="sm" 
              className="mt-3"
            />
          </CardBody>
        </Card>

        {/* Maintenance */}
        <Card className="border-l-4 border-l-orange-500">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">En Maintenance</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.overview.maintenanceAkadja}</p>
                <div className="flex items-center mt-1">
                  <p className="text-sm text-orange-600 font-medium">{maintenancePercentage}%</p>
                  <p className="text-sm text-gray-500 ml-1">nécessitent attention</p>
                </div>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <Progress 
              value={maintenancePercentage} 
              color="warning" 
              size="sm" 
              className="mt-3"
            />
          </CardBody>
        </Card>

        {/* Recent Activity */}
        <Card className="border-l-4 border-l-purple-500">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Nouveaux (30j)</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.overview.recentAkadja}</p>
                <p className="text-sm text-gray-500 mt-1">Ajoutés récemment</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>


      {/* État Opérationnel - Diagramme Circulaire */}
      <div className="grid grid-cols-1 gap-6">
        <Card className="shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">État Opérationnel</h3>
            </div>
            <p className="text-sm text-gray-500">Statut de fonctionnement des akadja</p>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Diagramme circulaire simple avec CSS */}
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  {Object.entries(stats.byStatus).map(([status, count], index) => {
                    const percentage = calculatePercentage(count, stats.overview.totalAkadja)
                    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
                    const color = colors[index % colors.length]
                    
                    return (
                      <div
                        key={status}
                        className="absolute inset-0 rounded-full border-8"
                        style={{
                          borderColor: color,
                          borderTopColor: index === 0 ? color : 'transparent',
                          borderRightColor: index === 1 ? color : 'transparent',
                          borderBottomColor: index === 2 ? color : 'transparent',
                          borderLeftColor: index === 3 ? color : 'transparent',
                          transform: `rotate(${index * 72}deg)`,
                        }}
                      />
                    )
                  })}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{stats.overview.totalAkadja}</div>
                      <div className="text-sm text-gray-500">Total</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Légende */}
              <div className="space-y-4">
                {Object.entries(stats.byStatus).map(([status, count], index) => {
                  const percentage = calculatePercentage(count, stats.overview.totalAkadja)
                  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
                  const color = colors[index % colors.length]
                  const getStatusIcon = (status: string) => {
                    switch (status) {
                      case 'NOUVEAU': return '🆕'
                      case 'ANCIEN': return '📅'
                      case 'ACTIF': return '✅'
                      case 'INACTIF': return '❌'
                      case 'MAINTENANCE': return '🔧'
                      default: return '❓'
                    }
                  }
                  
                  return (
                    <div key={status} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-lg">{getStatusIcon(status)}</span>
                        <span className="text-sm font-medium text-gray-700">{status}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{percentage}%</span>
                        <Chip 
                          size="sm" 
                          variant="flat" 
                          color={getStatusColor(status) as any}
                        >
                          {count}
                        </Chip>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

    </div>
  )
}
