"use client"

import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { useAkadjaGeoData, AkadjaGeoFeature } from "@/hooks/useAkadjaGeoData"

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

interface AkadjaGeoMapProps {
  features?: AkadjaGeoFeature[]
  selectedFeature?: AkadjaGeoFeature | null
  onFeatureSelect?: (feature: AkadjaGeoFeature | null) => void
  height?: string
  // Legacy props for backward compatibility
  selectedAkadja?: AkadjaGeoFeature | null
  onAkadjaSelect?: (akadja: AkadjaGeoFeature | null) => void
}

export default function AkadjaGeoMap({ 
  features,
  selectedFeature,
  onFeatureSelect,
  selectedAkadja, 
  onAkadjaSelect, 
  height = "h-96 lg:h-[600px]" 
}: AkadjaGeoMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const geoLayerRef = useRef<L.GeoJSON | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  
  const { data: geoData, loading, error } = useAkadjaGeoData()
  
  // Use provided features or fallback to loaded data
  const displayFeatures = features || geoData?.features || []
  const currentSelectedFeature = selectedFeature || selectedAkadja
  const currentOnFeatureSelect = onFeatureSelect || onAkadjaSelect

  // Fonction pour obtenir la couleur selon le type d'akadja
  const getPolygonStyle = (feature: AkadjaGeoFeature) => {
    let color = "#3B82F6" // Bleu par défaut
    let fillColor = "#3B82F6"
    
    switch (feature.properties.type) {
      case "Grand Acadja":
        color = "#10B981" // Vert
        fillColor = "#10B981"
        break
      case "Petit Acadja":
        color = "#F59E0B" // Ambre
        fillColor = "#F59E0B"
        break
      case "Moyen Acadja":
        color = "#8B5CF6" // Violet
        fillColor = "#8B5CF6"
        break
      default:
        color = "#6B7280" // Gris
        fillColor = "#6B7280"
        break
    }

    return {
      color: color,
      weight: 2,
      opacity: 0.8,
      fillColor: fillColor,
      fillOpacity: 0.4,
    }
  }

  // Fonction pour créer le contenu du popup
  const createPopupContent = (feature: AkadjaGeoFeature) => {
    const props = feature.properties
    return `
      <div class="p-3 min-w-[250px]">
        <h3 class="font-semibold text-lg mb-2 text-blue-800">${props.nom}</h3>
        <div class="space-y-2 text-sm">
          <div class="grid grid-cols-2 gap-2">
            <div>
              <span class="text-gray-500 font-medium">Type:</span>
              <div class="font-semibold text-blue-600">${props.type}</div>
            </div>
            <div>
              <span class="text-gray-500 font-medium">Superficie:</span>
              <div class="font-semibold">${(props.superficie / 10000).toFixed(2)} ha</div>
            </div>
          </div>
          
          <div class="border-t pt-2">
            <div class="grid grid-cols-2 gap-2">
              <div>
                <span class="text-gray-500 font-medium">Commune:</span>
                <div>${props.commune}</div>
              </div>
              <div>
                <span class="text-gray-500 font-medium">Village:</span>
                <div>${props.village}</div>
              </div>
            </div>
          </div>
          
          <div class="border-t pt-2">
            <div>
              <span class="text-gray-500 font-medium">Propriétaire:</span>
              <div>${props.proprietaire}</div>
            </div>
            <div>
              <span class="text-gray-500 font-medium">Agent:</span>
              <div>${props.agent}</div>
            </div>
          </div>
          
          ${props.date && props.date !== "1899-12-30" ? `
            <div class="border-t pt-2">
              <span class="text-gray-500 font-medium">Date:</span>
              <div>${new Date(props.date).toLocaleDateString('fr-FR')}</div>
            </div>
          ` : ""}
          
          ${props.autres ? `
            <div class="border-t pt-2">
              <span class="text-gray-500 font-medium">Autres informations:</span>
              <div class="text-xs">${props.autres}</div>
            </div>
          ` : ""}
        </div>
      </div>
    `
  }

  // Initialiser la carte
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Centre sur le lac Nokoué (coordonnées approximatives)
    const defaultCenter: [number, number] = [6.4, 2.42]
    
    const map = L.map(mapRef.current).setView(defaultCenter, 12)

    // Ajouter les tuiles
    const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map)

    // Optionnel: ajouter une couche satellite
    const satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: '&copy; <a href="https://www.esri.com/">Esri</a>',
      maxZoom: 18,
    })

    // Contrôle des couches
    const baseLayers = {
      "OpenStreetMap": osmLayer,
      "Satellite": satelliteLayer
    }

    L.control.layers(baseLayers).addTo(map)

    mapInstanceRef.current = map
    setIsLoaded(true)

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  // Ajouter les polygones des akadja
  useEffect(() => {
    if (!mapInstanceRef.current || !isLoaded || displayFeatures.length === 0) return

    // Supprimer la couche existante
    if (geoLayerRef.current) {
      mapInstanceRef.current.removeLayer(geoLayerRef.current)
    }

    // Créer un objet GeoJSON temporaire pour les features filtrées
    const filteredGeoData = {
      type: 'FeatureCollection' as const,
      features: displayFeatures
    }

    // Créer la nouvelle couche GeoJSON
    const geoLayer = L.geoJSON(filteredGeoData, {
      style: (feature) => {
        if (feature) {
          return getPolygonStyle(feature as AkadjaGeoFeature)
        }
        return {}
      },
      onEachFeature: (feature, layer) => {
        const akadjaFeature = feature as AkadjaGeoFeature
        
        // Ajouter le popup
        layer.bindPopup(createPopupContent(akadjaFeature), {
          maxWidth: 350,
          className: "custom-popup",
        })

        // Gérer les événements
        layer.on({
          mouseover: (e) => {
            const layer = e.target
            layer.setStyle({
              weight: 3,
              opacity: 1,
              fillOpacity: 0.6
            })
          },
          mouseout: (e) => {
            geoLayer.resetStyle(e.target)
          },
          click: (e) => {
            if (currentOnFeatureSelect) {
              currentOnFeatureSelect(akadjaFeature)
            }
            // Centrer sur l'akadja sélectionné
            mapInstanceRef.current?.fitBounds(e.target.getBounds())
          }
        })
      }
    })

    geoLayer.addTo(mapInstanceRef.current)
    geoLayerRef.current = geoLayer

    // Ajuster la vue pour montrer tous les akadja
    if (displayFeatures.length > 0) {
      mapInstanceRef.current.fitBounds(geoLayer.getBounds(), { padding: [20, 20] })
    }

  }, [displayFeatures, isLoaded, currentOnFeatureSelect])

  // Mettre en surbrillance l'akadja sélectionné
  useEffect(() => {
    if (!mapInstanceRef.current || !currentSelectedFeature || !geoLayerRef.current) return

    // Trouver la couche correspondante
    geoLayerRef.current.eachLayer((layer) => {
      const feature = (layer as any).feature as AkadjaGeoFeature
      if (feature.properties.id === currentSelectedFeature.properties.id) {
        // Centrer sur l'akadja sélectionné
        mapInstanceRef.current?.fitBounds((layer as any).getBounds())
        // Ouvrir le popup
        ;(layer as any).openPopup()
      }
    })
  }, [currentSelectedFeature])

  if (error) {
    return (
      <div className={`${height} w-full rounded-lg bg-red-50 border border-red-200 flex items-center justify-center`}>
        <div className="text-center text-red-600">
          <p className="font-medium">Erreur lors du chargement des données</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative z-0">
      <div
        ref={mapRef}
        className={`${height} w-full rounded-lg`}
        style={{ minHeight: "400px", zIndex: 1 }}
      />
      
      {/* Légende */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg z-[1000] max-w-xs">
        <h4 className="font-semibold text-sm mb-2">Types d'Akadja</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded border"></div>
            <span>Grand Akadja</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded border"></div>
            <span>Petit Akadja</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded border"></div>
            <span>Moyen Akadja</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-500 rounded border"></div>
            <span>Autre</span>
          </div>
        </div>
        
        {displayFeatures.length > 0 && (
          <div className="mt-3 pt-2 border-t text-xs text-gray-600">
            <div>Total: {displayFeatures.length} akadja</div>
            <div>Superficie totale: {(displayFeatures.reduce((sum, f) => sum + f.properties.superficie, 0) / 10000).toFixed(1)} ha</div>
          </div>
        )}
      </div>

      {/* Overlay de chargement */}
      {((loading && !features) || !isLoaded) && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">
              {loading && !features ? "Chargement des données..." : "Initialisation de la carte..."}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
