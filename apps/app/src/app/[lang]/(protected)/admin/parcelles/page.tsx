"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, Filter, RotateCcw, X, Edit, Trash2 } from "lucide-react"

interface Parcel {
  id: string
  parcelNumber: string
  lotNumber: string
  address: string
  district: string
  area: number
  usage: string
  legalStatus: string
  estimatedTax: number
  latitude?: number
  longitude?: number
  owner?: {
    id: string
    firstName: string
    lastName: string
    fullName: string
    phoneNumber?: string
    email?: string
  }
  createdAt: string
  updatedAt: string
}

export default function ParcellesPage() {
  const router = useRouter()
  const [selectedParcelle, setSelectedParcelle] = useState<Parcel | null>(null)
  const [parcelles, setParcelles] = useState<Parcel[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    district: 'all',
    usage: 'all',
    status: 'all',
    search: ''
  })
  const [showNewParcelForm, setShowNewParcelForm] = useState(false)
  const [owners, setOwners] = useState<any[]>([])

  const handleNewParcelle = () => {
    setShowNewParcelForm(true)
  }

  const handleParcelleClick = (parcelle: Parcel) => {
    setSelectedParcelle(parcelle)
  }

  const closeModal = () => {
    setSelectedParcelle(null)
  }

  const closeNewParcelForm = () => {
    setShowNewParcelForm(false)
  }

  // Charger les parcelles depuis l'API
  const fetchParcelles = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.district !== 'all') params.append('district', filters.district)
      if (filters.usage !== 'all') params.append('usage', filters.usage)
      if (filters.status !== 'all') params.append('status', filters.status)
      if (filters.search) params.append('search', filters.search)

      const response = await fetch(`/api/admin/parcels?${params}`)
      if (response.ok) {
        const data = await response.json() as Parcel[]
        setParcelles(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des parcelles:', error)
    } finally {
      setLoading(false)
    }
  }

  // Charger les propriétaires pour le formulaire
  const fetchOwners = async () => {
    try {
      const response = await fetch('/api/admin/owners')
      if (response.ok) {
        const data = await response.json() as any[]
        setOwners(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des propriétaires:', error)
    }
  }

  // Gérer les changements de filtres
  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  // Réinitialiser les filtres
  const resetFilters = () => {
    setFilters({
      district: 'all',
      usage: 'all', 
      status: 'all',
      search: ''
    })
  }

  // Supprimer une parcelle
  const handleDeleteParcelle = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette parcelle ?')) {
      try {
        const response = await fetch(`/api/admin/parcels/${id}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchParcelles()
          setSelectedParcelle(null)
        }
      } catch (error) {
        console.error('Erreur lors de la suppression:', error)
      }
    }
  }

  useEffect(() => {
    fetchParcelles()
    fetchOwners()
  }, [filters])

  // Départements du Bénin
  const departments = [
    { value: 'LITTORAL', label: 'Littoral (Cotonou)' },
    { value: 'ATLANTIQUE', label: 'Atlantique (Ouidah)' },
    { value: 'OUEME', label: 'Ouémé (Porto-Novo)' },
    { value: 'MONO', label: 'Mono (Lokossa)' },
    { value: 'COUFFO', label: 'Couffo (Aplahoué)' },
    { value: 'ZOU', label: 'Zou (Abomey)' },
    { value: 'COLLINES', label: 'Collines (Savalou)' },
    { value: 'BORGOU', label: 'Borgou (Parakou)' },
    { value: 'ALIBORI', label: 'Alibori (Kandi)' },
    { value: 'ATACORA', label: 'Atacora (Natitingou)' },
    { value: 'DONGA', label: 'Donga (Djougou)' },
    { value: 'PLATEAU', label: 'Plateau (Pobè)' }
  ]

  const usageOptions = [
    { value: 'TERRAIN_NU', label: 'Terrain nu' },
    { value: 'TERRAIN_BATI', label: 'Terrain bâti' },
    { value: 'COMMERCE', label: 'Commerce' },
    { value: 'PROJET_EN_COURS', label: 'Projet en cours' },
    { value: 'EXPLOITATION_AGRICOLE', label: 'Exploitation agricole' },
    { value: 'AUTRE', label: 'Autre' }
  ]

  const statusOptions = [
    { value: 'TITRE_FONCIER', label: 'Titre foncier' },
    { value: 'CERTIFICAT_PROPRIETE', label: 'Certificat de propriété' },
    { value: 'ARRETE_CONCESSION', label: 'Arrêté de concession' },
    { value: 'PERMIS_HABITER', label: 'Permis d\'habiter' },
    { value: 'OCCUPATION_PRECAIRE', label: 'Occupation précaire' }
  ]


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Parcelles</h1>
        <button
          onClick={handleNewParcelle}
          className="flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-white transition-colors hover:bg-gray-800"
        >
          <Plus className="h-4 w-4" />
          Nouveau
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-gray-700">Filtrer par</span>
        </div>

        <input
          type="text"
          placeholder="Rechercher..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        />

        <select 
          value={filters.district}
          onChange={(e) => handleFilterChange('district', e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">Tous les départements</option>
          {departments.map(dept => (
            <option key={dept.value} value={dept.value}>{dept.label}</option>
          ))}
        </select>

        <select 
          value={filters.usage}
          onChange={(e) => handleFilterChange('usage', e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">Tous les usages</option>
          {usageOptions.map(usage => (
            <option key={usage.value} value={usage.value}>{usage.label}</option>
          ))}
        </select>

        <select 
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">Tous les statuts</option>
          {statusOptions.map(status => (
            <option key={status.value} value={status.value}>{status.label}</option>
          ))}
        </select>

        <button 
          onClick={resetFilters}
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-800"
        >
          <RotateCcw className="h-4 w-4" />
          Restaurer
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">PARCELLE</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">LOT</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ADRESSE</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">PROPRIO</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">SUPERF.</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">USAGE</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">STATUT JURI.</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">IMPOT EXTIME</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    Chargement...
                  </td>
                </tr>
              ) : parcelles.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    Aucune parcelle trouvée
                  </td>
                </tr>
              ) : (
                parcelles.map((parcelle) => (
                  <tr
                    key={parcelle.id}
                    className="cursor-pointer hover:bg-gray-50"
                    onClick={() => handleParcelleClick(parcelle)}
                  >
                    <td className="px-4 py-3 text-sm text-gray-900">{parcelle.id.slice(-6)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded bg-green-600 text-xs font-medium text-white">
                          {parcelle.parcelNumber}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{parcelle.lotNumber}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{parcelle.address}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {parcelle.owner ? parcelle.owner.fullName : 'Non assigné'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{parcelle.area} m²</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {usageOptions.find(u => u.value === parcelle.usage)?.label || parcelle.usage}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {statusOptions.find(s => s.value === parcelle.legalStatus)?.label || parcelle.legalStatus}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-blue-600">
                        {parcelle.estimatedTax?.toLocaleString()} XOF
                        <span className="ml-1 text-xs text-gray-500">/an</span>
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de détails de parcelle */}
      {selectedParcelle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white">
            {/* Header avec image */}
            <div className="relative">
              <div className="flex h-20 items-center rounded-t-2xl bg-gradient-to-r from-green-400 to-blue-500 px-6">
                <div className="mr-4 flex h-16 w-16 items-center justify-center rounded-lg bg-white">
                  <div className="flex h-12 w-12 items-center justify-center rounded bg-green-100">
                    <span className="text-lg font-bold text-green-600">{selectedParcelle.parcelNumber}</span>
                  </div>
                </div>
                <div className="text-white">
                  <h2 className="text-xl font-bold">
                    Parcelle "{selectedParcelle.parcelNumber}" Lot {selectedParcelle.lotNumber}
                  </h2>
                  <p className="text-sm opacity-90">{selectedParcelle.address}</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white bg-opacity-20 text-white hover:bg-opacity-30"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Contenu */}
            <div className="space-y-6 p-6">
              {/* Informations principales */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1 text-sm text-gray-600">Superficie</p>
                  <p className="font-semibold text-gray-900">{selectedParcelle.area} m²</p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-gray-600">Forme</p>
                  <p className="font-semibold text-gray-900">rectangulaire</p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-gray-600">Propriétaire</p>
                  <p className="font-semibold text-gray-900">
                    {selectedParcelle.owner ? selectedParcelle.owner.fullName : 'Non assigné'}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-gray-600">Usage</p>
                  <p className="font-semibold text-gray-900">
                    {usageOptions.find(u => u.value === selectedParcelle.usage)?.label || selectedParcelle.usage}
                  </p>
                </div>
              </div>

              {/* Statut juridique */}
              <div>
                <p className="mb-1 text-sm text-gray-600">Statut juridique</p>
                <p className="font-semibold text-gray-900">
                  {statusOptions.find(s => s.value === selectedParcelle.legalStatus)?.label || selectedParcelle.legalStatus}
                </p>
              </div>

              {/* Séparateur */}
              <hr className="border-gray-200" />

              {/* Coordonnées */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1 text-sm text-gray-600">Latitude</p>
                  <p className="font-semibold text-gray-900">
                    {selectedParcelle.latitude || 'Non renseigné'}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-gray-600">Longitude</p>
                  <p className="font-semibold text-gray-900">
                    {selectedParcelle.longitude || 'Non renseigné'}
                  </p>
                </div>
              </div>

              {/* Impôt estimé */}
              <div className="rounded-lg bg-blue-50 p-4 text-center">
                <p className="mb-2 text-sm text-gray-600">Impôt estimé :</p>
                <p className="text-2xl font-bold text-blue-600">
                  {selectedParcelle.estimatedTax?.toLocaleString()} XOF
                  <span className="ml-1 text-sm font-normal text-gray-500">/an</span>
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                  <Edit className="h-4 w-4" />
                  Modifier
                </button>
                <button 
                  onClick={() => handleDeleteParcelle(selectedParcelle.id)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulaire d'ajout de nouvelle parcelle */}
      {showNewParcelForm && (
        <NewParcelForm 
          onClose={closeNewParcelForm}
          onSuccess={() => {
            fetchParcelles()
            closeNewParcelForm()
          }}
          owners={owners}
          departments={departments}
          usageOptions={usageOptions}
          statusOptions={statusOptions}
        />
      )}
    </div>
  )
}

// Composant formulaire d'ajout de parcelle
interface NewParcelFormProps {
  onClose: () => void
  onSuccess: () => void
  owners: any[]
  departments: { value: string; label: string }[]
  usageOptions: { value: string; label: string }[]
  statusOptions: { value: string; label: string }[]
}

function NewParcelForm({ onClose, onSuccess, owners, departments, usageOptions, statusOptions }: NewParcelFormProps) {
  const [formData, setFormData] = useState({
    parcelNumber: '',
    lotNumber: '',
    address: '',
    district: '',
    area: '',
    usage: '',
    legalStatus: '',
    ownerId: '',
    latitude: '',
    longitude: ''
  })
  const [loading, setLoading] = useState(false)
  const [estimatedTax, setEstimatedTax] = useState<number>(0)

  // Calculer l'impôt estimé en temps réel
  const calculateEstimatedTax = () => {
    if (!formData.district || !formData.area || !formData.usage || !formData.legalStatus) {
      setEstimatedTax(0)
      return
    }

    let baseAmount = 75000

    const districtMultipliers: { [key: string]: number } = {
      LITTORAL: 2.0,
      ATLANTIQUE: 1.8,
      OUEME: 1.6,
      MONO: 1.4,
      COUFFO: 1.2,
      ZOU: 1.3,
      COLLINES: 1.1,
      BORGOU: 1.2,
      ALIBORI: 1.0,
      ATACORA: 1.0,
      DONGA: 0.9,
      PLATEAU: 1.1,
    }

    const getAreaMultiplier = (area: number): number => {
      if (area <= 200) return 0.8
      if (area <= 500) return 1.0
      if (area <= 800) return 1.3
      if (area <= 1200) return 1.6
      return 2.0
    }

    const usageMultipliers: { [key: string]: number } = {
      TERRAIN_NU: 0.8,
      TERRAIN_BATI: 1.4,
      COMMERCE: 2.5,
      PROJET_EN_COURS: 1.1,
      EXPLOITATION_AGRICOLE: 0.6,
      AUTRE: 1.0,
    }

    const statusMultipliers: { [key: string]: number } = {
      TITRE_FONCIER: 1.3,
      CERTIFICAT_PROPRIETE: 1.2,
      ARRETE_CONCESSION: 1.0,
      PERMIS_HABITER: 0.9,
      OCCUPATION_PRECAIRE: 0.7,
    }

    const area = parseFloat(formData.area)
    const total =
      baseAmount *
      (districtMultipliers[formData.district] || 1) *
      getAreaMultiplier(area) *
      (usageMultipliers[formData.usage] || 1) *
      (statusMultipliers[formData.legalStatus] || 1)

    setEstimatedTax(Math.round(total))
  }

  useEffect(() => {
    calculateEstimatedTax()
  }, [formData.district, formData.area, formData.usage, formData.legalStatus])

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/admin/parcels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSuccess()
      } else {
        const error = await response.json() as { error: string }
        alert(error.error || 'Erreur lors de la création de la parcelle')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la création de la parcelle')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">Nouvelle Parcelle</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Identification */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parcelle *
              </label>
              <input
                type="text"
                required
                value={formData.parcelNumber}
                onChange={(e) => handleChange('parcelNumber', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Ex: A, B, C..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lot *
              </label>
              <input
                type="text"
                required
                value={formData.lotNumber}
                onChange={(e) => handleChange('lotNumber', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Ex: 1748"
              />
            </div>
          </div>

          {/* Localisation */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse *
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Adresse complète"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Département *
            </label>
            <select
              required
              value={formData.district}
              onChange={(e) => handleChange('district', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Sélectionner un département</option>
              {departments.map(dept => (
                <option key={dept.value} value={dept.value}>{dept.label}</option>
              ))}
            </select>
          </div>

          {/* Caractéristiques */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Superficie (m²) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={formData.area}
              onChange={(e) => handleChange('area', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              placeholder="500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Usage *
            </label>
            <select
              required
              value={formData.usage}
              onChange={(e) => handleChange('usage', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Sélectionner un usage</option>
              {usageOptions.map(usage => (
                <option key={usage.value} value={usage.value}>{usage.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Statut juridique *
            </label>
            <select
              required
              value={formData.legalStatus}
              onChange={(e) => handleChange('legalStatus', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Sélectionner un statut</option>
              {statusOptions.map(status => (
                <option key={status.value} value={status.value}>{status.label}</option>
              ))}
            </select>
          </div>

          {/* Propriétaire */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Propriétaire (optionnel)
            </label>
            <select
              value={formData.ownerId}
              onChange={(e) => handleChange('ownerId', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              <option value="">Aucun propriétaire assigné</option>
              {owners.map(owner => (
                <option key={owner.id} value={owner.id}>{owner.fullName}</option>
              ))}
            </select>
          </div>

          {/* Coordonnées GPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude (optionnel)
              </label>
              <input
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => handleChange('latitude', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                placeholder="6.370123"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude (optionnel)
              </label>
              <input
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => handleChange('longitude', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
                placeholder="2.427891"
              />
            </div>
          </div>

          {/* Impôt estimé */}
          {estimatedTax > 0 && (
            <div className="rounded-lg bg-blue-50 p-4 text-center">
              <p className="mb-2 text-sm text-gray-600">Impôt estimé :</p>
              <p className="text-2xl font-bold text-blue-600">
                {estimatedTax.toLocaleString()} XOF
                <span className="ml-1 text-sm font-normal text-gray-500">/an</span>
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
