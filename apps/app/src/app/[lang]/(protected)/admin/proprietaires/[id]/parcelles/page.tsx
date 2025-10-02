"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Calendar, CreditCard, Eye, Edit, Trash2 } from "lucide-react"

interface Parcel {
  id: string
  parcelNumber: string
  lotNumber: string
  reference: string
  address: string
  district: string
  area: number
  propertyType: string
  usage: string
  legalStatus: string
  taxAmount: number
  taxYear: number
  lastPaymentDate: string | null
  totalPayments: number
  isPaid: boolean
  createdAt: string
  updatedAt: string
}

interface Owner {
  id: string
  firstName: string
  lastName: string
  fullName: string
  nationality: string
  phoneNumber?: string
  email?: string
}

export default function OwnerParcelsPage() {
  const params = useParams()
  const router = useRouter()
  const ownerId = params.id as string
  
  const [parcels, setParcels] = useState<Parcel[]>([])
  const [owner, setOwner] = useState<Owner | null>(null)
  const [loading, setLoading] = useState(true)

  // Récupérer les informations du propriétaire
  const fetchOwner = async () => {
    try {
      const response = await fetch(`/api/admin/owners/${ownerId}`)
      if (response.ok) {
        const data = await response.json() as Owner
        setOwner(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement du propriétaire:', error)
    }
  }

  // Récupérer les parcelles du propriétaire
  const fetchParcels = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/admin/owners/${ownerId}/parcels`)
      if (response.ok) {
        const data = await response.json() as Parcel[]
        setParcels(data)
      }
    } catch (error) {
      console.error('Erreur lors du chargement des parcelles:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getStatusBadge = (isPaid: boolean) => {
    return isPaid ? (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
        Payé
      </span>
    ) : (
      <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
        Impayé
      </span>
    )
  }

  const getPropertyTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      'BATI': 'Bâti',
      'COMMERCIAL': 'Commercial',
      'INDUSTRIEL': 'Industriel',
      'AGRICOLE': 'Agricole',
      'TERRAIN_NU': 'Terrain nu'
    }
    return types[type] || type
  }

  const getLegalStatusLabel = (status: string) => {
    const statuses: Record<string, string> = {
      'TITRE_FONCIER': 'Titre foncier',
      'CERTIFICAT_PROPRIETE': 'Certificat de propriété',
      'ACTE_VENTE': 'Acte de vente',
      'OCCUPATION_PRECAIRE': 'Occupation précaire'
    }
    return statuses[status] || status
  }

  useEffect(() => {
    if (ownerId) {
      fetchOwner()
      fetchParcels()
    }
  }, [ownerId])

  return (
    <div className="space-y-6">
      {/* Header avec retour */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Parcelles de {owner?.fullName || 'Propriétaire'}
          </h1>
          {owner && (
            <p className="text-sm text-gray-600 mt-1">
              {owner.nationality} • {owner.phoneNumber || owner.email || 'Contact non renseigné'}
            </p>
          )}
        </div>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total parcelles</p>
              <p className="text-lg font-semibold text-gray-900">{parcels.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CreditCard className="h-5 w-5 text-green-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Parcelles payées</p>
              <p className="text-lg font-semibold text-gray-900">
                {parcels.filter(p => p.isPaid).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Calendar className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Parcelles impayées</p>
              <p className="text-lg font-semibold text-gray-900">
                {parcels.filter(p => !p.isPaid).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CreditCard className="h-5 w-5 text-orange-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total impôts</p>
              <p className="text-lg font-semibold text-gray-900">
                {formatCurrency(parcels.reduce((sum, p) => sum + p.taxAmount, 0))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des parcelles */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Liste des parcelles</h2>
        </div>

        {loading ? (
          <div className="px-6 py-8 text-center text-gray-500">
            Chargement des parcelles...
          </div>
        ) : parcels.length === 0 ? (
          <div className="px-6 py-8 text-center text-gray-500">
            Aucune parcelle trouvée pour ce propriétaire
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Référence
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Adresse
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Superficie
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type/Usage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut juridique
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Impôt {new Date().getFullYear()}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {parcels.map((parcel) => (
                  <tr key={parcel.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {parcel.reference}
                      </div>
                      <div className="text-sm text-gray-500">
                        {parcel.district}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate">
                        {parcel.address}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {parcel.area.toLocaleString()} m²
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getPropertyTypeLabel(parcel.propertyType)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {parcel.usage}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {getLegalStatusLabel(parcel.legalStatus)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {formatCurrency(parcel.taxAmount)}
                      </div>
                      {parcel.lastPaymentDate && (
                        <div className="text-xs text-gray-500">
                          Dernier paiement: {new Date(parcel.lastPaymentDate).toLocaleDateString('fr-FR')}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(parcel.isPaid)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => router.push(`/fr/admin/parcelles/${parcel.id}`)}
                          className="text-indigo-600 hover:text-indigo-900"
                          title="Voir les détails"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          className="text-gray-600 hover:text-gray-900"
                          title="Modifier"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          className="text-red-600 hover:text-red-900"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
