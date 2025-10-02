"use client"

import { useState, useEffect } from "react"
import { Filter, RotateCcw, MapPin, Plus, Edit, Trash2, Waves } from "lucide-react"
import dynamic from 'next/dynamic'
import { useAkadjaGeoData } from "@/hooks/useAkadjaGeoData"
import SimpleAddAkadjaModal from "@/components/akadja/SimpleAddAkadjaModal"

// Import dynamique pour éviter les erreurs SSR avec Leaflet
const AkadjaGeoMap = dynamic(() => import('@/components/akadja/AkadjaGeoMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-gray-500">Chargement de la carte...</div>
    </div>
  )
})

interface Akadja {
  id: string
  name: string
  description?: string
  latitude: number
  longitude: number
  zone: string
  type: string
  status: string
  size?: number
  depth?: number
  capacity?: number
  ownerName?: string
  ownerContact?: string
  installationDate?: string
  lastMaintenance?: string
  nextMaintenance?: string
  notes?: string
  images: string[]
  isPublic: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy?: {
    id: string
    name?: string
    username?: string
  }
}

export default function CartographiePage() {
  const { data: geoData, loading, refetch } = useAkadjaGeoData()
  const [selectedAkadja, setSelectedAkadja] = useState<any>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [filters, setFilters] = useState({
    commune: '',
    type: '',
  })

  const handleAddAkadja = () => {
    setShowAddModal(true)
  }

  const handleAkadjaSuccess = () => {
    // Recharger les données QGIS après ajout
    refetch()
    console.log('Akadja ajouté avec succès dans la cartographie')
  }

  const handleEditAkadja = (akadja: Akadja) => {
    // TODO: Implement edit akadja functionality
    console.log('Edit akadja:', akadja)
  }

  const handleDeleteAkadja = (akadja: Akadja) => {
    // TODO: Implement delete akadja functionality
    console.log('Delete akadja:', akadja)
  }

  const resetFilters = () => {
    setFilters({
      commune: '',
      type: '',
    })
  }

  // Statistiques basées sur les données QGIS
  const stats = {
    total: geoData?.features.length || 0,
    grandAkadja: geoData?.features.filter(f => f.properties.type === 'Grand Acadja').length || 0,
    petitAkadja: geoData?.features.filter(f => f.properties.type === 'Petit Acadja').length || 0,
    hectares: geoData ? (geoData.features.reduce((sum, f) => sum + f.properties.superficie, 0) / 10000).toFixed(1) : 0
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cartographie des Akadja</h1>
          <p className="text-gray-600">Gérez et visualisez tous les akadja sur la carte interactive</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filtres:</span>
          </div>
          
          <select
            value={filters.commune}
            onChange={(e) => setFilters(prev => ({ ...prev, commune: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Toutes les communes</option>
            <option value="So-Ava">So-Ava</option>
            {/* Autres communes seront ajoutées dynamiquement */}
          </select>

          <select
            value={filters.type}
            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Tous les types</option>
            <option value="Grand Acadja">Grand Akadja</option>
            <option value="Petit Acadja">Petit Akadja</option>
            <option value="Moyen Acadja">Moyen Akadja</option>
          </select>

          <button
            onClick={resetFilters}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Réinitialiser
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MapPin className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <MapPin className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Grands Akadja</p>
              <p className="text-2xl font-bold text-gray-900">{stats.grandAkadja}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <MapPin className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Petits Akadja</p>
              <p className="text-2xl font-bold text-gray-900">{stats.petitAkadja}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Waves className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Hectares</p>
              <p className="text-2xl font-bold text-gray-900">{stats.hectares}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Carte Interactive</h2>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              {loading ? 'Chargement...' : `976 akadja(s) affiché(s)`}
            </div>
            <button
              onClick={handleAddAkadja}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Ajouter un Akadja
            </button>
          </div>
        </div>

        {loading ? (
          <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-gray-500">Chargement de la carte...</div>
          </div>
        ) : (
          <AkadjaGeoMap 
            height="h-[600px]"
            onAkadjaSelect={(akadja) => {
              // Adapter les données QGIS au format attendu si nécessaire
              console.log('Akadja sélectionné:', akadja)
            }}
          />
        )}
      </div>

      {/* Modal d'ajout d'akadja */}
      <SimpleAddAkadjaModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={handleAkadjaSuccess}
      />
    </div>
  )
}
