"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    // Rediriger vers le tableau de bord admin des akadja
    router.push("/fr/admin/akadja")
  }, [router])

  // Page vide pendant le chargement
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="text-center">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
        <p className="text-gray-600">Chargement du tableau de bord...</p>
      </div>
    </div>
  )
}
