"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, Edit, Trash2, Filter, RotateCcw, X, Eye } from "lucide-react"

interface Owner {
  id: string
  firstName: string
  lastName: string
  fullName: string
  nationality: string
  birthDate?: string
  gender?: "M" | "F"
  ifu?: string
  npi?: string
  profession?: string
  phoneNumber?: string
  email?: string
  address?: string
  totalParcels: number
  totalTaxAmount: number
  parcels: any[]
  createdAt: string
  updatedAt: string
}

export default function ProprietairesPage() {
  const router = useRouter()
  const [owners, setOwners] = useState<Owner[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewOwnerForm, setShowNewOwnerForm] = useState(false)
  const [filters, setFilters] = useState({
    nationality: 'all',
    search: ''
  })

  // Charger les propriétaires depuis l'API
  const fetchOwners = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.nationality !== 'all') params.append('nationality', filters.nationality)
      if (filters.search) params.append('search', filters.search)

      const response = await fetch(`/api/admin/owners?${params}`)
      if (response.ok) {
        const data = await response.json() as Owner[]
        setOwners(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des propriétaires:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      nationality: 'all',
      search: ''
    })
  }

  const handleDeleteOwner = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce propriétaire ?')) {
      try {
        const response = await fetch(`/api/admin/owners/${id}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchOwners()
        } else {
          const error = await response.json() as { error: string }
          alert(error.error || 'Erreur lors de la suppression')
        }
      } catch (error) {
        console.error('Erreur lors de la suppression:', error)
      }
    }
  }

  useEffect(() => {
    fetchOwners()
  }, [filters])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Propriétaires</h1>
        <button 
          onClick={() => setShowNewOwnerForm(true)}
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
          value={filters.nationality}
          onChange={(e) => handleFilterChange('nationality', e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">Toutes les nationalités</option>
          <option value="Béninoise">Béninoise</option>
          <option value="Française">Française</option>
          <option value="Ivoirienne">Ivoirienne</option>
          <option value="Autre">Autre</option>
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
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Profil</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nom & Prénoms</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Nationalité</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Naissance</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Sexe</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">IFU</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Profession</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Parcelle (s)</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    Chargement...
                  </td>
                </tr>
              ) : owners.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-gray-500">
                    Aucun propriétaire trouvé
                  </td>
                </tr>
              ) : (
                owners.map((owner) => (
                  <tr key={owner.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                        <span className="text-sm font-medium text-orange-600">
                          {owner.firstName?.charAt(0)}{owner.lastName?.charAt(0)}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{owner.fullName}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{owner.nationality}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {owner.birthDate ? new Date(owner.birthDate).toLocaleDateString('fr-FR') : 'Non renseigné'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{owner.gender || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{owner.ifu || 'Non renseigné'}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{owner.profession || 'Non renseigné'}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => router.push(`/fr/admin/proprietaires/${owner.id}/parcelles`)}
                        className="flex h-6 w-6 items-center justify-center rounded border border-orange-300 bg-orange-100 text-xs font-medium text-orange-600 hover:bg-orange-200 cursor-pointer transition-colors"
                        title={`Voir les ${owner.totalParcels} parcelle(s)`}
                      >
                        {owner.totalParcels}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => router.push(`/fr/admin/proprietaires/${owner.id}/parcelles`)}
                          className="rounded p-1 transition-colors hover:bg-gray-100"
                          title="Voir les parcelles"
                        >
                          <Eye className="h-4 w-4 text-blue-600" />
                        </button>
                        <button className="rounded p-1 transition-colors hover:bg-gray-100">
                          <Edit className="h-4 w-4 text-gray-600" />
                        </button>
                        <button 
                          onClick={() => handleDeleteOwner(owner.id)}
                          className="rounded p-1 transition-colors hover:bg-gray-100"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Formulaire d'ajout de nouveau propriétaire */}
      {showNewOwnerForm && (
        <NewOwnerForm 
          onClose={() => setShowNewOwnerForm(false)}
          onSuccess={() => {
            fetchOwners()
            setShowNewOwnerForm(false)
          }}
        />
      )}
    </div>
  )
}

// Composant formulaire d'ajout de propriétaire
interface NewOwnerFormProps {
  onClose: () => void
  onSuccess: () => void
}

function NewOwnerForm({ onClose, onSuccess }: NewOwnerFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    nationality: 'Béninoise',
    birthDate: '',
    gender: '',
    ifu: '',
    npi: '',
    profession: '',
    phoneNumber: '',
    email: '',
    address: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/admin/owners', {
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
        alert(error.error || 'Erreur lors de la création du propriétaire')
      }
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la création du propriétaire')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">Nouveau Propriétaire</h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Informations personnelles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nationalité
              </label>
              <select
                value={formData.nationality}
                onChange={(e) => handleChange('nationality', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              >
                <option value="Béninoise">Béninoise</option>
                <option value="Française">Française</option>
                <option value="Ivoirienne">Ivoirienne</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de naissance
              </label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => handleChange('birthDate', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sexe
            </label>
            <select
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
            >
              <option value="">Sélectionner</option>
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
            </select>
          </div>

          {/* Informations professionnelles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                IFU
              </label>
              <input
                type="text"
                value={formData.ifu}
                onChange={(e) => handleChange('ifu', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
                placeholder="Identifiant Fiscal Unique"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                NPI
              </label>
              <input
                type="text"
                value={formData.npi}
                onChange={(e) => handleChange('npi', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
                placeholder="Numéro de Propriétaire Immobilier"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profession
            </label>
            <input
              type="text"
              value={formData.profession}
              onChange={(e) => handleChange('profession', e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
            />
          </div>

          {/* Contact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-orange-500"
            />
          </div>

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
