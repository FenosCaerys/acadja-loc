"use client"

import { useState } from "react"
import { Card, CardBody, CardHeader } from "@nextui-org/react"
import dynamic from "next/dynamic"

// Import dynamique pour éviter les erreurs SSR avec Leaflet
const AkadjaGeoMap = dynamic(() => import("@/components/akadja/AkadjaGeoMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full rounded-lg bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-sm text-gray-600">Chargement de la carte...</p>
      </div>
    </div>
  ),
})
import { AkadjaGeoFeature } from "@/hooks/useAkadjaGeoData"

export default function CarteQgisPage() {
  const [selectedAkadja, setSelectedAkadja] = useState<AkadjaGeoFeature | null>(null)

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Carte des Akadja - Données QGIS
        </h1>
        <p className="text-gray-600">
          Visualisation des akadja du lac Nokoué avec les données importées de QGIS
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Carte principale */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold">Localisation des Akadja</h2>
            </CardHeader>
            <CardBody className="p-0">
              <AkadjaGeoMap
                selectedAkadja={selectedAkadja}
                onAkadjaSelect={setSelectedAkadja}
                height="h-[600px]"
              />
            </CardBody>
          </Card>
        </div>

        {/* Panneau d'informations */}
        <div className="space-y-4">
          {selectedAkadja ? (
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Détails de l'Akadja</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-blue-800 text-lg">
                      {selectedAkadja.properties.nom}
                    </h4>
                    <p className="text-sm text-gray-600">ID: {selectedAkadja.properties.id}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Type</div>
                      <div className="font-semibold text-blue-700">
                        {selectedAkadja.properties.type}
                      </div>
                    </div>

                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Superficie</div>
                      <div className="font-semibold text-green-700">
                        {(selectedAkadja.properties.superficie / 10000).toFixed(2)} hectares
                      </div>
                      <div className="text-xs text-gray-500">
                        ({selectedAkadja.properties.superficie.toFixed(0)} m²)
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Localisation</div>
                      <div className="font-medium">
                        <div>{selectedAkadja.properties.commune}</div>
                        <div className="text-sm text-gray-600">
                          {selectedAkadja.properties.village}
                        </div>
                        <div className="text-xs text-gray-500">
                          {selectedAkadja.properties.departement}
                        </div>
                      </div>
                    </div>

                    <div className="bg-amber-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Propriétaire</div>
                      <div className="font-medium text-amber-800">
                        {selectedAkadja.properties.proprietaire}
                      </div>
                    </div>

                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Agent responsable</div>
                      <div className="font-medium text-purple-800">
                        {selectedAkadja.properties.agent}
                      </div>
                    </div>

                    {selectedAkadja.properties.date && 
                     selectedAkadja.properties.date !== "1899-12-30" && (
                      <div className="bg-indigo-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-600">Date</div>
                        <div className="font-medium text-indigo-800">
                          {new Date(selectedAkadja.properties.date).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                    )}

                    {selectedAkadja.properties.autres && (
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <div className="text-sm text-gray-600">Informations supplémentaires</div>
                        <div className="text-sm font-medium">
                          {selectedAkadja.properties.autres}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedAkadja(null)}
                    className="w-full mt-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Fermer les détails
                  </button>
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardBody>
                <div className="text-center text-gray-500 py-8">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p>Cliquez sur un akadja sur la carte pour voir ses détails</p>
                </div>
              </CardBody>
            </Card>
          )}

          {/* Statistiques */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Informations QGIS</h3>
            </CardHeader>
            <CardBody>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Source:</span>
                  <span className="font-medium">Export QGIS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Format:</span>
                  <span className="font-medium">GeoJSON</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Projection:</span>
                  <span className="font-medium">WGS84</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Géométrie:</span>
                  <span className="font-medium">MultiPolygon</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
