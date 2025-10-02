// Types pour les API routes
import { AkadjaStatus } from "@prisma/client"

export interface CreateAkadjaRequest {
  name: string
  description?: string
  latitude: number
  longitude: number
  locationDetails?: string
  status: AkadjaStatus
  size?: number
  depth?: number
  capacity?: number
  ownerName?: string
  ownerContact?: string
  installationDate?: string
  lastMaintenance?: string
  nextMaintenance?: string
  isActive?: boolean
  isPublic?: boolean
  notes?: string
  images?: string[]
}

export interface UpdateAkadjaRequest {
  id: string
  name?: string
  description?: string
  latitude?: number
  longitude?: number
  locationDetails?: string
  status?: AkadjaStatus
  size?: number
  depth?: number
  capacity?: number
  ownerName?: string
  ownerContact?: string
  installationDate?: string
  lastMaintenance?: string
  nextMaintenance?: string
  isActive?: boolean
  isPublic?: boolean
  notes?: string
  images?: string[]
}

export interface UpdateUserRequest {
  firstName?: string
  lastName?: string
  phoneNumber?: string
  npi?: string
  profileCompletionStep?: number
}
