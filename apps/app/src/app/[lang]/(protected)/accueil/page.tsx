"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { BottomNav } from "@/components/ui/BottomNav"
import { PageLayout } from "@/components/ui/PageLayout"
import { useAuth } from "@/hooks/useAuth"
import { useUserData } from "@/hooks/useUserData"
import { MapPin, ChevronRight, Fish, Activity, TrendingUp } from "lucide-react"

export default function AccueilPage() {
  const router = useRouter()
  const { user: authUser } = useAuth()
  const { user, loading, error } = useUserData(authUser?.id || null)
  const [activeTab, setActiveTab] = useState<"accueil" | "historique" | "moi">("accueil")
  const [akadjaStats, setAkadjaStats] = useState({
    total: 0,
    active: 0,
    nouveau: 0,
    maintenance: 0
  })

  // Fetch akadja statistics
  useEffect(() => {
    const fetchAkadjaStats = async () => {
      try {
        const response = await fetch('/api/akadja')
        if (response.ok) {
          const result = await response.json() as { data: any[] }
          const akadjaList = result.data || []
          
          setAkadjaStats({
            total: akadjaList.length,
            active: akadjaList.filter((a: any) => a.status === 'ACTIF').length,
            nouveau: akadjaList.filter((a: any) => a.status === 'NOUVEAU').length,
            maintenance: akadjaList.filter((a: any) => a.status === 'MAINTENANCE').length
          })
        }
      } catch (error) {
        console.error('Error fetching akadja stats:', error)
      }
    }

    fetchAkadjaStats()
  }, [])

  const handleTabChange = (tab: "accueil" | "historique" | "moi") => {
    const routes = {
      accueil: "/fr/accueil",
      historique: "/fr/historique",
      moi: "/fr/moi",
    }
    router.push(routes[tab])
  }

  const handleViewMap = () => {
    router.push("/fr")
  }

  return (
    <PageLayout activeTab={activeTab}>
      {/* Layout responsive: mobile first, puis desktop */}
      <div className="mx-auto w-full max-w-md lg:mx-auto lg:max-w-6xl">
        {/* En-tête utilisateur */}
        <div className="bg-blue-600 px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <span className="text-lg font-bold text-white">
                {(user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || "Utilisateur" : "Utilisateur").charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-white">
                Bonjour, {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || "Utilisateur" : "Utilisateur"}
              </h1>
              <p className="text-sm text-blue-100">Bienvenue sur la plateforme Akadja</p>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex-1 p-4 lg:p-8">
          {/* Statistiques des Akadja */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Aperçu des Akadja</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Fish className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total</p>
                    <p className="text-2xl font-bold text-gray-900">{akadjaStats.total}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Activity className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Actifs</p>
                    <p className="text-2xl font-bold text-gray-900">{akadjaStats.active}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Nouveaux</p>
                    <p className="text-2xl font-bold text-gray-900">{akadjaStats.nouveau}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <Activity className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Maintenance</p>
                    <p className="text-2xl font-bold text-gray-900">{akadjaStats.maintenance}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions rapides */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions rapides</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <button
                onClick={handleViewMap}
                className="bg-white rounded-lg shadow-sm border p-6 text-left hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Voir la carte</h3>
                    <p className="text-sm text-gray-600">Explorez tous les akadja sur la carte interactive</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </button>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Fish className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Mes Akadja</h3>
                    <p className="text-sm text-gray-600">Gérez vos pièges à poisson</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Informations */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 mb-2">À propos des Akadja</h3>
            <p className="text-sm text-blue-800">
              Les akadja sont des structures de pêche traditionnelles utilisées pour capturer les poissons. 
              Cette plateforme vous permet de localiser et de gérer ces installations sur le lac.
            </p>
          </div>
        </div>

        {/* Navigation - Mobile uniquement */}
        <div className="lg:hidden">
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </div>
    </PageLayout>
  )
}
