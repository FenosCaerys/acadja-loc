"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

// Désactiver la génération statique pour cette page
export const dynamic = "force-dynamic"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    // Rediriger vers la landing page
    router.push("/fr/landing")
  }, [router])

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="text-center">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
        <p className="text-gray-600">Chargement d'Acadjaloc...</p>
      </div>
    </div>
  )
}
