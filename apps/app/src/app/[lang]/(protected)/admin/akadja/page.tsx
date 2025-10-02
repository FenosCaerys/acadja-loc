"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"
import { Card, CardBody, CardHeader } from "@nextui-org/card"
import { Button } from "@nextui-org/button"
import { Input } from "@nextui-org/input"
import { Select, SelectItem } from "@nextui-org/select"
import { Textarea } from "@nextui-org/input"
import { Switch } from "@nextui-org/switch"
import { Chip } from "@nextui-org/chip"
import { Spinner } from "@nextui-org/spinner"
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@nextui-org/modal"
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@nextui-org/table"
import { Tooltip } from "@nextui-org/tooltip"
import { Plus, Edit, Trash2, Eye, MapPin, Filter, Map } from "lucide-react"
import { toast } from "react-toastify"
import Link from "next/link"
import { useAkadjaGeoData, AkadjaGeoFeature } from "@/hooks/useAkadjaGeoData"
import SimpleAddAkadjaModal from "@/components/akadja/SimpleAddAkadjaModal"
import GeometryInput, { GeometryData } from "@/components/akadja/GeometryInput"

interface Akadja {
  id: string
  name: string
  description?: string
  latitude: number
  longitude: number
  locationDetails?: string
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
  isActive: boolean
  isPublic: boolean
  createdAt: string
  updatedAt: string
  createdBy?: {
    id: string
    name?: string
    username?: string
  }
}

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

const statusOptions = [
  { key: "NOUVEAU", label: "Nouveau" },
  { key: "ANCIEN", label: "Ancien" },
  { key: "INACTIF", label: "Inactif" },
  { key: "MAINTENANCE", label: "En maintenance" },
]

export default function AdminAkadjaPage() {
  const [akadjaList, setAkadjaList] = useState<Akadja[]>([])
  const [selectedAkadja, setSelectedAkadja] = useState<Akadja | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  
  // Données QGIS pour les statistiques
  const { data: geoData, refetch: refetchGeoData } = useAkadjaGeoData()
  const [isEditing, setIsEditing] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  
  // Authentication
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()
  
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure()

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    latitude: "",
    longitude: "",
    locationDetails: "",
    status: "",
    size: "",
    depth: "",
    capacity: "",
    ownerName: "",
    ownerContact: "",
    installationDate: "",
    lastMaintenance: "",
    nextMaintenance: "",
    notes: "",
    isPublic: true,
  })

  // État pour la géométrie QGIS
  const [geometry, setGeometry] = useState<GeometryData | null>(null)
  const [useAdvancedGeometry, setUseAdvancedGeometry] = useState(false)

  // Get auth headers
  const getAuthHeaders = () => {
    const userId = localStorage.getItem("userId")
    const userRole = localStorage.getItem("userRole")
    return {
      "Content-Type": "application/json",
      "x-user-id": userId || "",
      "x-user-role": userRole || "",
    }
  }

  // Fetch akadja data from QGIS
  const fetchAkadja = async () => {
    try {
      setLoading(true)
      console.log("🔍 Fetching QGIS akadja data...")
      
      const response = await fetch("/api/akadja-geo?format=simple")
      
      console.log("📡 Response status:", response.status)
      const data = await response.json() as { success: boolean; data?: any[]; error?: string }
      console.log("📊 Response data:", data)

      if (data.success && data.data) {
        console.log("✅ QGIS Akadja loaded:", data.data.length, "items")
        
        // Convertir les données QGIS au format attendu par le tableau
        const convertedData = data.data.map((feature: any) => ({
          id: feature.properties.id.toString(),
          name: feature.properties.nom,
          description: `${feature.properties.type} - ${feature.properties.commune}`,
          latitude: 0, // Sera calculé à partir de la géométrie si nécessaire
          longitude: 0,
          locationDetails: `${feature.properties.village}, ${feature.properties.commune}`,
          status: feature.properties.type === "Grand Acadja" ? "NOUVEAU" : "ANCIEN",
          size: feature.properties.superficie ? feature.properties.superficie / 10000 : undefined, // Convertir m² en hectares
          depth: undefined,
          capacity: undefined,
          ownerName: feature.properties.proprietaire !== "Inédit" ? feature.properties.proprietaire : undefined,
          ownerContact: undefined,
          installationDate: feature.properties.date && feature.properties.date !== "1899-12-30" ? feature.properties.date : undefined,
          lastMaintenance: undefined,
          nextMaintenance: undefined,
          notes: feature.properties.autres || undefined,
          images: [],
          isActive: true,
          isPublic: true,
          createdAt: feature.properties.date || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: {
            id: "qgis",
            name: feature.properties.agent !== "Inédit" ? feature.properties.agent : "QGIS Import",
            username: "qgis"
          }
        }))
        
        setAkadjaList(convertedData)
      } else {
        console.error("❌ API Error:", data.error)
        toast.error(data.error || "Erreur lors du chargement des akadja QGIS")
      }
    } catch (error) {
      console.error("💥 Fetch error:", error)
      toast.error("Erreur de connexion")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAkadja()
  }, [])

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      latitude: "",
      longitude: "",
      locationDetails: "",
      status: "",
      size: "",
      depth: "",
      capacity: "",
      ownerName: "",
      ownerContact: "",
      installationDate: "",
      lastMaintenance: "",
      nextMaintenance: "",
      notes: "",
      isPublic: true,
    })
    setGeometry(null)
    setUseAdvancedGeometry(false)
  }

  const handleCreate = () => {
    setShowAddModal(true)
  }

  const handleAkadjaSuccess = () => {
    // Recharger les données QGIS et la liste des akadja de la BDD
    refetchGeoData()
    fetchAkadja()
  }

  // Créer des données de test
  const createTestData = async () => {
    try {
      setSubmitting(true)
      
      const testAkadja = [
        {
          name: "Akadja Nord-Est",
          description: "Grand akadja situé au nord-est du lac Nokoué",
          latitude: 6.4123,
          longitude: 2.4234,
          locationDetails: "Près du village de Ganvié",
          status: "NOUVEAU",
          size: 150.5,
          depth: 2.8,
          capacity: 500,
          ownerName: "Koffi Mensah",
          ownerContact: "+229 97 12 34 56",
          installationDate: new Date('2024-01-15').toISOString(),
          notes: "Akadja récemment installé avec de bons résultats",
          isPublic: true
        },
        {
          name: "Akadja Sud-Ouest",
          description: "Petit akadja traditionnel",
          latitude: 6.3987,
          longitude: 2.4156,
          locationDetails: "Zone de pêche traditionnelle",
          status: "ANCIEN",
          size: 75.2,
          depth: 1.5,
          capacity: 200,
          ownerName: "Adjoa Tognon",
          ownerContact: "+229 96 87 65 43",
          installationDate: new Date('2023-06-10').toISOString(),
          lastMaintenance: new Date('2024-08-20').toISOString(),
          nextMaintenance: new Date('2025-02-20').toISOString(),
          notes: "Akadja bien entretenu, production stable",
          isPublic: true
        },
        {
          name: "Akadja Central",
          description: "Akadja de taille moyenne au centre du lac",
          latitude: 6.4056,
          longitude: 2.4195,
          locationDetails: "Zone centrale du lac Nokoué",
          status: "NOUVEAU",
          size: 112.8,
          depth: 2.2,
          capacity: 350,
          ownerName: "Séraphin Dossou",
          ownerContact: "+229 95 23 45 67",
          installationDate: new Date('2023-11-22').toISOString(),
          notes: "Akadja très productif, zone poissonneuse",
          isPublic: true
        }
      ]

      let successCount = 0
      for (const akadjaData of testAkadja) {
        try {
          const response = await fetch('/api/akadja', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(akadjaData)
          })
          
          if (response.ok) {
            successCount++
          }
        } catch (error) {
          console.error('Error creating test akadja:', error)
        }
      }

      if (successCount > 0) {
        toast.success(`${successCount} akadja de test créés avec succès !`)
        fetchAkadja()
      } else {
        toast.error("Erreur lors de la création des données de test")
      }
    } catch (error) {
      console.error('Error creating test data:', error)
      toast.error("Erreur lors de la création des données de test")
    } finally {
      setSubmitting(false)
    }
  }

  // Open edit modal
  const handleEdit = (akadja: Akadja) => {
    setSelectedAkadja(akadja)
    setIsEditing(true)
    setFormData({
      name: akadja.name,
      description: akadja.description || "",
      latitude: akadja.latitude.toString(),
      longitude: akadja.longitude.toString(),
      locationDetails: akadja.locationDetails || "",
      status: akadja.status,
      size: akadja.size?.toString() || "",
      depth: akadja.depth?.toString() || "",
      capacity: akadja.capacity?.toString() || "",
      ownerName: akadja.ownerName || "",
      ownerContact: akadja.ownerContact || "",
      installationDate: akadja.installationDate ? new Date(akadja.installationDate).toISOString().split('T')[0] : "",
      lastMaintenance: akadja.lastMaintenance ? new Date(akadja.lastMaintenance).toISOString().split('T')[0] : "",
      nextMaintenance: akadja.nextMaintenance ? new Date(akadja.nextMaintenance).toISOString().split('T')[0] : "",
      notes: akadja.notes || "",
      isPublic: akadja.isPublic,
    })
    onOpen()
  }

  // Handle form submission
  const handleSubmit = async () => {
    try {
      setSubmitting(true)

      // Validate required fields
      if (!formData.name || !formData.status) {
        toast.error("Veuillez remplir tous les champs obligatoires")
        return
      }

      // Validation selon le mode de localisation
      if (useAdvancedGeometry) {
        if (!geometry || !geometry.coordinates || !geometry.coordinates[0]) {
          toast.error("Veuillez définir la géométrie de l'akadja")
          return
        }
      } else {
        if (!formData.latitude || !formData.longitude) {
          toast.error("Veuillez remplir la latitude et longitude")
          return
        }
      }

      let submitData: any = {
        ...formData,
        size: formData.size ? parseFloat(formData.size) : undefined,
        depth: formData.depth ? parseFloat(formData.depth) : undefined,
        capacity: formData.capacity ? parseInt(formData.capacity) : undefined,
        installationDate: formData.installationDate ? new Date(formData.installationDate).toISOString() : undefined,
        lastMaintenance: formData.lastMaintenance ? new Date(formData.lastMaintenance).toISOString() : undefined,
        nextMaintenance: formData.nextMaintenance ? new Date(formData.nextMaintenance).toISOString() : undefined,
      }

      if (useAdvancedGeometry && geometry) {
        // Mode géométrie avancée : utiliser les coordonnées du polygone
        // Calculer le centroide du polygone pour latitude/longitude
        const coords = geometry.coordinates[0][0]
        const centerLat = coords.reduce((sum, coord) => sum + coord[1], 0) / coords.length
        const centerLng = coords.reduce((sum, coord) => sum + coord[0], 0) / coords.length
        
        submitData.latitude = centerLat
        submitData.longitude = centerLng
        submitData.geometry = geometry
      } else {
        // Mode simple : utiliser latitude/longitude
        submitData.latitude = parseFloat(formData.latitude)
        submitData.longitude = parseFloat(formData.longitude)
      }

      const url = isEditing ? `/api/akadja/${selectedAkadja?.id}` : "/api/akadja"
      const method = isEditing ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: getAuthHeaders(),
        body: JSON.stringify(submitData),
      })

      const data = await response.json() as ApiResponse

      if (data.success) {
        toast.success(data.message || `Akadja ${isEditing ? "modifié" : "créé"} avec succès`)
        
        // Si on utilise la géométrie avancée, aussi sauvegarder dans le système QGIS
        if (useAdvancedGeometry && geometry) {
          try {
            const geoFeature = {
              type: "Feature",
              properties: {
                nom: formData.name,
                type: "Nouveau Akadja",
                commune: "So-Ava",
                village: formData.locationDetails || "Non renseigné",
                departement: "Atlantique",
                proprietaire: formData.ownerName || "Non renseigné",
                agent: "Admin",
                superficie: geometry.coordinates[0][0].length > 0 ? 1000 : 0, // Estimation
                autres: formData.notes || "",
                photos: "",
                date: new Date().toISOString().split('T')[0]
              },
              geometry: geometry
            }
            
            await fetch('/api/akadja-geo', {
              method: 'POST',
              headers: getAuthHeaders(),
              body: JSON.stringify(geoFeature)
            })
            
            // Recharger les données QGIS
            refetchGeoData()
          } catch (error) {
            console.warn("Erreur lors de la sauvegarde QGIS:", error)
          }
        }
        
        onClose()
        fetchAkadja()
      } else {
        toast.error(data.error || `Erreur lors de la ${isEditing ? "modification" : "création"}`)
      }
    } catch (error) {
      toast.error("Erreur de connexion")
      console.error("Error submitting akadja:", error)
    } finally {
      setSubmitting(false)
    }
  }

  // Handle delete
  const handleDelete = async () => {
    if (!selectedAkadja) return

    try {
      setSubmitting(true)
      const response = await fetch(`/api/akadja/${selectedAkadja.id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      })

      const data = await response.json() as ApiResponse

      if (data.success) {
        toast.success("Akadja supprimé avec succès")
        onDeleteClose()
        fetchAkadja()
      } else {
        toast.error(data.error || "Erreur lors de la suppression")
      }
    } catch (error) {
      toast.error("Erreur de connexion")
      console.error("Error deleting akadja:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "NOUVEAU": return "success"
      case "ANCIEN": return "warning"
      case "ACTIF": return "primary"
      case "INACTIF": return "default"
      case "MAINTENANCE": return "danger"
      default: return "default"
    }
  }


  // Check authentication
  if (authLoading || loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" />
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user || user.role !== "admin") {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Accès non autorisé</h3>
            <p className="text-red-600">Vous devez être connecté en tant qu'administrateur pour accéder à cette page.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Akadja (Données QGIS)</h1>
          <p className="text-gray-600">Visualisez et gérez les 976 akadja importés depuis QGIS</p>
        </div>
        <div className="flex gap-2">
          <Button
            color="primary"
            startContent={<Plus className="h-4 w-4" />}
            onClick={handleCreate}
          >
            Ajouter un akadja
          </Button>
          <Button
            color="secondary"
            variant="bordered"
            onClick={() => window.open('/fr/carte-qgis', '_blank')}
          >
            Voir sur la carte
          </Button>
        </div>
      </div>

      {/* Stats Cards - Données QGIS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {geoData?.features.length || 0}
            </div>
            <div className="text-sm text-gray-600">Total akadja</div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {geoData?.features.filter(f => f.properties.type === "Grand Acadja").length || 0}
            </div>
            <div className="text-sm text-gray-600">Grands Akadja</div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {geoData?.features.filter(f => f.properties.type === "Petit Acadja").length || 0}
            </div>
            <div className="text-sm text-gray-600">Petits Akadja</div>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {geoData ? (geoData.features.reduce((sum, f) => sum + f.properties.superficie, 0) / 10000).toFixed(1) : 0}
            </div>
            <div className="text-sm text-gray-600">Hectares totaux</div>
          </CardBody>
        </Card>
      </div>

      {/* Akadja Table */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Liste des Akadja</h2>
            <div className="text-sm text-gray-600">
              {loading ? "Chargement..." : `${akadjaList.length} akadja(s) trouvé(s)`}
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <Table aria-label="Akadja QGIS table">
            <TableHeader>
              <TableColumn>NOM</TableColumn>
              <TableColumn>TYPE</TableColumn>
              <TableColumn>LOCALISATION</TableColumn>
              <TableColumn>SUPERFICIE</TableColumn>
              <TableColumn>PROPRIÉTAIRE</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody emptyContent={
              loading ? "Chargement des données..." : 
              akadjaList.length === 0 ? "Aucun akadja trouvé. Créez-en un nouveau !" : undefined
            }>
              {akadjaList.map((akadja) => (
                <TableRow key={akadja.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{akadja.name}</div>
                      <div className="text-xs text-gray-500">ID: {akadja.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Chip
                      color={akadja.description?.includes("Grand") ? "success" : 
                             akadja.description?.includes("Petit") ? "warning" : "primary"}
                      size="sm"
                      variant="flat"
                    >
                      {akadja.description?.split(" - ")[0] || "Akadja"}
                    </Chip>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{akadja.locationDetails}</div>
                      <div className="text-xs text-gray-500">{akadja.description?.split(" - ")[1]}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {akadja.size ? `${akadja.size.toFixed(2)} ha` : "-"}
                    </div>
                  </TableCell>
                  <TableCell>{akadja.ownerName || "-"}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Tooltip content="Voir sur la carte QGIS">
                        <Button
                          isIconOnly
                          size="sm"
                          variant="flat"
                          onClick={() => window.open(`/fr/carte-qgis`, '_blank')}
                        >
                          <MapPin className="h-4 w-4" />
                        </Button>
                      </Tooltip>
                      <Tooltip content="Voir détails">
                        <Button
                          isIconOnly
                          size="sm"
                          variant="flat"
                          onClick={() => {
                            toast.info(`Akadja: ${akadja.name}\nType: ${akadja.description?.split(" - ")[0]}\nLocalisation: ${akadja.locationDetails}\nSuperficie: ${akadja.size ? akadja.size.toFixed(2) + " ha" : "Non renseignée"}\nPropriétaire: ${akadja.ownerName || "Non renseigné"}`)
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Create/Edit Modal */}
      <Modal 
        isOpen={isOpen} 
        onClose={onClose} 
        size="2xl" 
        scrollBehavior="inside"
        classNames={{
          wrapper: "z-[9999]",
          backdrop: "z-[9998]"
        }}
      >
        <ModalContent>
          <ModalHeader>
            {isEditing ? "Modifier l'akadja" : "Ajouter un akadja"}
          </ModalHeader>
          <ModalBody>
            <div className="space-y-4">
              <Input
                label="Nom *"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                isRequired
              />

              <Textarea
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label={useAdvancedGeometry ? "Latitude (calculée automatiquement)" : "Latitude *"}
                  type="number"
                  step="any"
                  value={formData.latitude}
                  onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                  isRequired={!useAdvancedGeometry}
                  isDisabled={useAdvancedGeometry}
                />
                <Input
                  label={useAdvancedGeometry ? "Longitude (calculée automatiquement)" : "Longitude *"}
                  type="number"
                  step="any"
                  value={formData.longitude}
                  onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                  isRequired={!useAdvancedGeometry}
                  isDisabled={useAdvancedGeometry}
                />
              </div>

              {useAdvancedGeometry && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Mode géométrie avancée</h4>
                  <p className="text-sm text-blue-700">
                    Dans ce mode, vous définissez la forme exacte de l'akadja comme dans les données QGIS. 
                    La latitude et longitude seront calculées automatiquement à partir du centre du polygone.
                  </p>
                </div>
              )}

              <Input
                label="Détails de localisation"
                value={formData.locationDetails}
                onChange={(e) => setFormData({ ...formData, locationDetails: e.target.value })}
              />

              <Select
                label="Statut *"
                selectedKeys={formData.status ? [formData.status] : []}
                onSelectionChange={(keys) => setFormData({ ...formData, status: Array.from(keys)[0] as string })}
                isRequired
              >
                {statusOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Taille (m)"
                  type="number"
                  step="any"
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                />
                <Input
                  label="Profondeur (m)"
                  type="number"
                  step="any"
                  value={formData.depth}
                  onChange={(e) => setFormData({ ...formData, depth: e.target.value })}
                />
                <Input
                  label="Capacité (poissons)"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Nom du propriétaire"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                />
                <Input
                  label="Contact du propriétaire"
                  value={formData.ownerContact}
                  onChange={(e) => setFormData({ ...formData, ownerContact: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Date d'installation"
                  type="date"
                  value={formData.installationDate}
                  onChange={(e) => setFormData({ ...formData, installationDate: e.target.value })}
                />
                <Input
                  label="Dernière maintenance"
                  type="date"
                  value={formData.lastMaintenance}
                  onChange={(e) => setFormData({ ...formData, lastMaintenance: e.target.value })}
                />
                <Input
                  label="Prochaine maintenance"
                  type="date"
                  value={formData.nextMaintenance}
                  onChange={(e) => setFormData({ ...formData, nextMaintenance: e.target.value })}
                />
              </div>

              <Textarea
                label="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />

              <Switch
                isSelected={formData.isPublic}
                onValueChange={(value) => setFormData({ ...formData, isPublic: value })}
              >
                Visible au public
              </Switch>

              <div className="space-y-4">
                <Switch
                  isSelected={useAdvancedGeometry}
                  onValueChange={setUseAdvancedGeometry}
                >
                  Utiliser la géométrie avancée (compatible QGIS)
                </Switch>

                {useAdvancedGeometry && (
                  <GeometryInput
                    value={geometry || undefined}
                    onChange={setGeometry}
                    centerLat={parseFloat(formData.latitude) || 6.4}
                    centerLng={parseFloat(formData.longitude) || 2.4}
                    superficie={parseFloat(formData.size) || 0.5}
                  />
                )}
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={onClose}>
              Annuler
            </Button>
            <Button
              color="primary"
              onPress={handleSubmit}
              isLoading={submitting}
            >
              {isEditing ? "Modifier" : "Créer"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal 
        isOpen={isDeleteOpen} 
        onClose={onDeleteClose}
        classNames={{
          wrapper: "z-[9999]",
          backdrop: "z-[9998]"
        }}
      >
        <ModalContent>
          <ModalHeader>Confirmer la suppression</ModalHeader>
          <ModalBody>
            <p>
              Êtes-vous sûr de vouloir supprimer l'akadja "{selectedAkadja?.name}" ?
              Cette action est irréversible.
            </p>
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={onDeleteClose}>
              Annuler
            </Button>
            <Button
              color="danger"
              onPress={handleDelete}
              isLoading={submitting}
            >
              Supprimer
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Modal d'ajout d'akadja */}
      <SimpleAddAkadjaModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={handleAkadjaSuccess}
      />
    </div>
  )
}
