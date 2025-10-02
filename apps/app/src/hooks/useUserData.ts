import { useState, useEffect } from "react"
import { AkadjaStatus, AdminAction } from "@prisma/client"

interface Akadja {
  id: string
  name: string
  description?: string | null
  latitude: number
  longitude: number
  status: AkadjaStatus
  ownerName?: string | null
  ownerContact?: string | null
  isActive: boolean
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

interface AdminLog {
  id: string
  action: AdminAction
  entity: string
  entityId: string
  description: string
  createdAt: Date
}

interface User {
  id: string
  firstName?: string | null
  lastName?: string | null
  email: string
  phoneNumber?: string | null
  npi?: string | null
  nationality?: string | null
  profession?: string | null
  role?: string
  createdAt?: Date | null
  akadjaEntries?: Akadja[]
  adminLogs?: AdminLog[]
}

export function useUserData(userId: string | null) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId || userId.trim() === "") {
      setLoading(false)
      setError("ID utilisateur manquant")
      return
    }

    const fetchUserData = async () => {
      try {
        setLoading(true)
        
        // Essayer d'abord l'API owners (pour les propriétaires connectés avec NPI)
        let response = await fetch(`/api/owners/${userId}`)
        
        // Si pas trouvé dans owners, essayer dans users (pour les admins)
        if (!response.ok && response.status === 404) {
          response = await fetch(`/api/users/${userId}`)
        }
        
        if (!response.ok) {
          throw new Error("Erreur lors de la récupération des données utilisateur")
        }

        const userData = await response.json() as User
        setUser(userData)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue")
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [userId])

  const refreshUserData = async () => {
    if (!userId) return

    try {
      setLoading(true)
      const response = await fetch(`/api/users/${userId}`)
      
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des données utilisateur")
      }

      const userData = await response.json() as User
      setUser(userData)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue")
    } finally {
      setLoading(false)
    }
  }

  return {
    user,
    loading,
    error,
    refreshUserData,
  }
}
