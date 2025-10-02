"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { Card, CardBody, CardHeader } from "@nextui-org/card"
import { Button } from "@nextui-org/button"
import { Select, SelectItem } from "@nextui-org/select"
import { Chip } from "@nextui-org/chip"
import { Spinner } from "@nextui-org/spinner"
import { MapPin, Filter, Eye, Home, Waves } from "lucide-react"
import Link from "next/link"
import { useAkadjaGeoData, AkadjaGeoFeature } from "@/hooks/useAkadjaGeoData"

// Import the QGIS map component dynamically to avoid SSR issues
const AkadjaGeoMap = dynamic(() => import("@/components/akadja/AkadjaGeoMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-96 items-center justify-center">
      <Spinner size="lg" />
    </div>
  ),
})

// Options de filtrage pour les données QGIS
const typeOptions = [
  { key: "all", label: "Tous les types" },
  { key: "Grand Acadja", label: "Grand Akadja" },
  { key: "Petit Acadja", label: "Petit Akadja" },
  { key: "Moyen Acadja", label: "Moyen Akadja" },
]

// Commune options will be generated dynamically from data

export default function AkadjaPage() {
  const { data: geoData, loading, error } = useAkadjaGeoData()
  const [filteredAkadja, setFilteredAkadja] = useState<AkadjaGeoFeature[]>([])
  const [selectedAkadja, setSelectedAkadja] = useState<AkadjaGeoFeature | null>(null)
  
  // Filters
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedCommune, setSelectedCommune] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)

  // Generate commune options dynamically from data
  const communeOptions = [
    { key: "all", label: "Toutes les communes" },
    ...Array.from(new Set(geoData?.features.map(f => f.properties.commune) || []))
      .map(commune => ({ key: commune, label: commune }))
  ]

  // Apply filters when data or filters change
  useEffect(() => {
    if (!geoData) return

    let filtered = geoData.features

    if (selectedType !== "all") {
      filtered = filtered.filter(akadja => akadja.properties.type === selectedType)
    }

    if (selectedCommune !== "all") {
      filtered = filtered.filter(akadja => akadja.properties.commune === selectedCommune)
    }

    setFilteredAkadja(filtered)
  }, [geoData, selectedType, selectedCommune])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Grand Acadja":
        return "success"
      case "Petit Acadja":
        return "warning"
      case "Moyen Acadja":
        return "primary"
      default:
        return "default"
    }
  }


  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex h-96 items-center justify-center">
          <div className="text-center">
            <Spinner size="lg" />
            <p className="mt-4 text-gray-600">Chargement des akadja...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-md mx-auto">
          <CardBody className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <Button
              color="primary"
              onClick={() => window.location.reload()}
            >
              Réessayer
            </Button>
          </CardBody>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                <Waves className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  <span className="text-blue-600">Acadja</span>
                  <span className="text-cyan-600">loc</span>
                </h1>
                <p className="text-xs text-gray-500">Carte des Akadja</p>
              </div>
            </div>
            <Button
              as={Link}
              href="/fr/landing"
              variant="flat"
              size="sm"
              startContent={<Home className="h-4 w-4" />}
            >
              Accueil
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Carte Interactive
              </h2>
              <p className="text-sm sm:text-base text-gray-600">
                Localisation des blocs de pièges à poisson sur le lac
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">
                  {filteredAkadja.length} akadja{filteredAkadja.length > 1 ? "s" : ""}
                </span>
              </div>
              <Button
                color="primary"
                variant="flat"
                size="sm"
                startContent={<Filter className="h-4 w-4" />}
                onClick={() => setShowFilters(!showFilters)}
              >
                Filtres
              </Button>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <Card className="mb-6 shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold">Filtrer les akadja</h3>
              </div>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Select
                  label="Type d'Akadja"
                  placeholder="Sélectionner un type"
                  selectedKeys={[selectedType]}
                  onSelectionChange={(keys) => setSelectedType(Array.from(keys)[0] as string)}
                  classNames={{
                    trigger: "h-12"
                  }}
                >
                  {typeOptions.map((option) => (
                    <SelectItem key={option.key} value={option.key}>
                      {option.label}
                    </SelectItem>
                  ))}
                </Select>
                <Select
                  label="Commune"
                  placeholder="Sélectionner une commune"
                  selectedKeys={[selectedCommune]}
                  onSelectionChange={(keys) => setSelectedCommune(Array.from(keys)[0] as string)}
                  classNames={{
                    trigger: "h-12"
                  }}
                >
                  {communeOptions.map((option) => (
                    <SelectItem key={option.key} value={option.key}>
                      {option.label}
                    </SelectItem>
                  ))}
                </Select>
              </div>
            </CardBody>
          </Card>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Map */}
          <div className="xl:col-span-2 order-2 xl:order-1">
            <Card className="shadow-lg">
              <CardBody className="p-0">
                <div className="h-[500px] sm:h-[600px] lg:h-[700px]">
                  <AkadjaGeoMap
                    features={filteredAkadja}
                    selectedFeature={selectedAkadja}
                    onFeatureSelect={setSelectedAkadja}
                  />
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Akadja Details & Stats */}
          <div className="space-y-4 order-1 xl:order-2">
          {selectedAkadja ? (
            <Card className="shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex flex-col gap-3 w-full">
                  <h3 className="text-xl font-bold text-gray-900">{selectedAkadja.properties.nom}</h3>
                  <div className="flex flex-wrap gap-2">
                    <Chip
                      color={getTypeColor(selectedAkadja.properties.type)}
                      size="sm"
                      variant="flat"
                      className="font-medium"
                    >
                      {selectedAkadja.properties.type}
                    </Chip>
                    <Chip
                      color="secondary"
                      size="sm"
                      variant="flat"
                      className="font-medium"
                    >
                      {selectedAkadja.properties.commune}
                    </Chip>
                  </div>
                </div>
              </CardHeader>
              <CardBody className="space-y-4 pt-0">
                {selectedAkadja.properties.autres && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700 leading-relaxed">{selectedAkadja.properties.autres}</p>
                  </div>
                )}

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Informations</h4>
                  <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-gray-600">Superficie:</span>
                      <span className="text-sm font-semibold text-gray-900">{selectedAkadja.properties.superficie.toFixed(2)} ha</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-gray-600">Département:</span>
                      <span className="text-sm font-semibold text-gray-900">{selectedAkadja.properties.departement}</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-gray-600">Village:</span>
                      <span className="text-sm font-semibold text-gray-900">{selectedAkadja.properties.village}</span>
                    </div>

                    {selectedAkadja.properties.date && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-sm text-gray-600">Date:</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {new Date(selectedAkadja.properties.date).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center py-1">
                      <span className="text-sm text-gray-600">Agent:</span>
                      <span className="text-sm font-semibold text-gray-900">{selectedAkadja.properties.agent}</span>
                    </div>
                  </div>
                </div>

                {selectedAkadja.properties.proprietaire && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Propriétaire</h4>
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                      <p className="font-semibold text-gray-900">{selectedAkadja.properties.proprietaire}</p>
                    </div>
                  </div>
                )}

                {selectedAkadja.properties.photos && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Photos</h4>
                    <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                      <p className="text-sm text-gray-700">{selectedAkadja.properties.photos}</p>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500">
                    ID: {selectedAkadja.properties.id}
                  </p>
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card className="shadow-lg">
              <CardBody className="text-center py-12">
                <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-8 w-8 text-gray-400" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Aucun akadja sélectionné</h4>
                <p className="text-sm text-gray-500">
                  Cliquez sur un marqueur de la carte pour afficher les détails
                </p>
              </CardBody>
            </Card>
          )}

          {/* Summary Stats */}
          <Card className="shadow-lg">
            <CardHeader className="pb-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                Statistiques
              </h3>
            </CardHeader>
            <CardBody className="space-y-3 pt-0">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">{filteredAkadja.length}</div>
                  <div className="text-xs text-gray-600 mt-1">Total</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {filteredAkadja.filter(a => a.properties.type === "Grand Acadja").length}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Grands</div>
                </div>
                <div className="bg-cyan-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-cyan-600">
                    {filteredAkadja.filter(a => a.properties.type === "Petit Acadja").length}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Petits</div>
                </div>
                <div className="bg-amber-50 p-3 rounded-lg text-center">
                  <div className="text-2xl font-bold text-amber-600">
                    {filteredAkadja.filter(a => a.properties.type === "Moyen Acadja").length}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Moyens</div>
                </div>
              </div>
            </CardBody>
          </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
