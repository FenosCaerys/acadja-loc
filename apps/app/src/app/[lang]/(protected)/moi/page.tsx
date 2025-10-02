"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronRight, User, LogOut } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { useUserData } from "@/hooks/useUserData"
import { BottomNav } from "@/components/ui/BottomNav"
import { PageLayout } from "@/components/ui/PageLayout"

// Composant ProfileSection simple
interface ProfileSectionProps {
  title: string
  items: Array<{
    id: string
    label: string
    isLogout?: boolean
    onClick: () => void
  }>
}

function ProfileSection({ title, items }: ProfileSectionProps) {
  return (
    <div className="mb-6">
      {title && <h2 className="text-lg font-semibold text-gray-900 mb-3 px-4">{title}</h2>}
      <div className="bg-white rounded-lg shadow-sm border">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={item.onClick}
            className={`w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors ${
              index !== items.length - 1 ? 'border-b border-gray-100' : ''
            } ${item.isLogout ? 'text-red-600' : 'text-gray-900'}`}
          >
            <span className="font-medium">{item.label}</span>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function MoiPage() {
  const router = useRouter()
  const { user: authUser, logout } = useAuth()
  const { user, loading } = useUserData(authUser?.id || null)
  const [activeTab, setActiveTab] = useState<"accueil" | "historique" | "moi">("moi")

  const handleTabChange = (tab: "accueil" | "historique" | "moi") => {
    const routes = {
      accueil: "/fr/accueil",
      historique: "/fr/historique",
      moi: "/fr/moi",
    }
    router.push(routes[tab])
  }

  const handleCompleteProfile = () => {
    // TODO: Implémenter la navigation vers la complétion du profil
    console.log("Compléter le profil")
  }

  const handleLogout = () => {
    logout()
  }

  const handleNavigation = (section: string) => {
    const routes: { [key: string]: string } = {
      "mes-akadja": "/fr",
      "mes-infos": "/fr/mes-infos",
      "modifier-profil": "/fr/modifier-profil",
      "notification": "/fr/notifications",
      "langue": "/fr/langue",
      "termes-conditions": "/fr/termes-conditions",
      "privacy-policy": "/fr/privacy-policy"
    }
    
    if (routes[section]) {
      router.push(routes[section])
    } else {
      console.log(`Route non définie pour: ${section}`)
    }
  }

  // Sections de la page profil
  const moiSection = [
    {
      id: "mes-akadja",
      label: "Mes Akadja",
      onClick: () => handleNavigation("mes-akadja"),
    },
    {
      id: "mes-infos",
      label: "Mes infos",
      onClick: () => handleNavigation("mes-infos"),
    },
  ]

  const parametresSection = [
    {
      id: "modifier-profil",
      label: "Modifier profil",
      onClick: () => handleNavigation("modifier-profil"),
    },
    {
      id: "notification",
      label: "Notification",
      onClick: () => handleNavigation("notification"),
    },
    {
      id: "securite",
      label: "Sécurité",
      onClick: () => handleNavigation("securite"),
    },
    {
      id: "langue",
      label: "Langue",
      onClick: () => handleNavigation("langue"),
    },
  ]

  // Section supprimée - Autres et Confidentialité retirés

  const infoGeneralSection = [
    {
      id: "termes-conditions",
      label: "Termes & conditions",
      onClick: () => handleNavigation("termes-conditions"),
    },
    {
      id: "privacy-policy",
      label: "Privacy Policy",
      onClick: () => handleNavigation("privacy-policy"),
    },
  ]

  const deconnexionSection = [
    {
      id: "deconnexion",
      label: "Déconnexion",
      isLogout: true,
      onClick: handleLogout,
    },
  ]

  return (
    <PageLayout activeTab={activeTab}>
      {/* Layout responsive: mobile first, puis desktop */}
      <div className="mx-auto w-full max-w-md lg:mx-auto lg:max-w-6xl">
        {/* En-tête profil avec dernière connexion */}
        <div className="bg-[#1A1A1A] px-4 py-6">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-500">
              <span className="text-lg font-bold text-white">
                {(user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || "Utilisateur" : "Utilisateur").charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-white">
                {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || "Utilisateur" : "Utilisateur"}
              </h1>
              <p className="text-sm text-gray-400">{user?.phoneNumber || "Non renseigné"}</p>
              <p className="text-xs text-gray-500 mt-1">
                Membre depuis : {user?.createdAt 
                  ? new Date(user.createdAt).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })
                  : "Aujourd'hui"
                }
              </p>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex-1 lg:flex lg:gap-8 lg:p-8">
          {/* Colonne principale (mobile: full width, desktop: full width) */}
          <div className="flex-1">
            {/* Sections du profil */}
            <div className="pb-4 pt-6">
              {/* Section Moi */}
              <ProfileSection title="Moi" items={moiSection} />

              {/* Section Paramètres */}
              <ProfileSection title="Paramètres" items={parametresSection} />

              {/* Section Autres supprimée */}

              {/* Section Info général */}
              <ProfileSection title="Info général" items={infoGeneralSection} />

              {/* Section Déconnexion */}
              <ProfileSection title="" items={deconnexionSection} />
            </div>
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
