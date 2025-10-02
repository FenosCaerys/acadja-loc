"use client"

import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { Button } from "@nextui-org/react"
import { Plus, Edit, Trash2 } from "lucide-react"

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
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

interface InteractiveMapProps {
  akadjaList: Akadja[]
  selectedAkadja: Akadja | null
  onAkadjaSelect: (akadja: Akadja | null) => void
  onAddAkadja?: (latitude: number, longitude: number) => void
  onEditAkadja?: (akadja: Akadja) => void
  onDeleteAkadja?: (akadja: Akadja) => void
  isEditing?: boolean
}

export default function InteractiveMap({ 
  akadjaList, 
  selectedAkadja, 
  onAkadjaSelect,
  onAddAkadja,
  onEditAkadja,
  onDeleteAkadja,
  isEditing = false
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [isAddingMode, setIsAddingMode] = useState(false)

  // Custom icons for different statuses
  const getMarkerIcon = (status: string, type: string, isSelected = false) => {
    let color = "#3B82F6" // Default blue

    switch (status) {
      case "NOUVEAU":
        color = "#10B981" // Green
        break
      case "ANCIEN":
        color = "#F59E0B" // Amber
        break
      case "ACTIF":
        color = "#3B82F6" // Blue
        break
      case "INACTIF":
        color = "#6B7280" // Gray
        break
      case "MAINTENANCE":
        color = "#EF4444" // Red
        break
    }

    const iconSize = type === "COMPLEXE" ? 35 : 30
    const borderColor = isSelected ? "#FF6B35" : "white"
    const borderWidth = isSelected ? 4 : 3

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="
          background-color: ${color};
          width: ${iconSize}px;
          height: ${iconSize}px;
          border-radius: 50%;
          border: ${borderWidth}px solid ${borderColor};
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        ">
          ${type === "COMPLEXE" ? "C" : type === "TEMPORAIRE" ? "T" : type === "PERMANENT" ? "P" : "S"}
        </div>
      `,
      iconSize: [iconSize, iconSize],
      iconAnchor: [iconSize / 2, iconSize / 2],
    })
  }

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Default center (Lac Nokoué, Benin)
    const defaultCenter: [number, number] = [6.4, 2.4]
    
    const map = L.map(mapRef.current).setView(defaultCenter, 11)

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map)

    // Add click handler for adding new akadja
    map.on('click', (e) => {
      if (isAddingMode && onAddAkadja) {
        onAddAkadja(e.latlng.lat, e.latlng.lng)
        setIsAddingMode(false)
      }
    })

    mapInstanceRef.current = map
    setIsLoaded(true)

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [isAddingMode, onAddAkadja])

  // Update markers when akadja list changes
  useEffect(() => {
    if (!mapInstanceRef.current || !isLoaded) return

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current?.removeLayer(marker)
    })
    markersRef.current = []

    // Add new markers
    const newMarkers: L.Marker[] = []
    const bounds = L.latLngBounds([])

    akadjaList.forEach(akadja => {
      const isSelected = selectedAkadja?.id === akadja.id
      const marker = L.marker([akadja.latitude, akadja.longitude], {
        icon: getMarkerIcon(akadja.status, akadja.type, isSelected),
      })

      // Create popup content with admin actions
      const popupContent = `
        <div class="p-3 min-w-[250px]">
          <h3 class="font-semibold text-lg mb-2">${akadja.name}</h3>
          ${akadja.description ? `<p class="text-sm text-gray-600 mb-2">${akadja.description}</p>` : ""}
          <div class="space-y-1 text-sm mb-3">
            <div class="flex justify-between">
              <span class="text-gray-500">Zone:</span>
              <span class="font-medium">${akadja.zone}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Type:</span>
              <span class="font-medium">${akadja.type}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Statut:</span>
              <span class="font-medium">${akadja.status}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Public:</span>
              <span class="font-medium">${akadja.isPublic ? 'Oui' : 'Non'}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-500">Actif:</span>
              <span class="font-medium">${akadja.isActive ? 'Oui' : 'Non'}</span>
            </div>
            ${akadja.size ? `
              <div class="flex justify-between">
                <span class="text-gray-500">Taille:</span>
                <span class="font-medium">${akadja.size}m</span>
              </div>
            ` : ""}
            ${akadja.ownerName ? `
              <div class="flex justify-between">
                <span class="text-gray-500">Propriétaire:</span>
                <span class="font-medium">${akadja.ownerName}</span>
              </div>
            ` : ""}
          </div>
          ${isEditing ? `
            <div class="flex gap-2">
              <button 
                onclick="window.editAkadja('${akadja.id}')"
                class="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Modifier
              </button>
              <button 
                onclick="window.deleteAkadja('${akadja.id}')"
                class="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-1"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3,6 5,6 21,6"/>
                  <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6m3,0V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6"/>
                </svg>
                Supprimer
              </button>
            </div>
          ` : `
            <button 
              onclick="window.selectAkadja('${akadja.id}')"
              class="w-full bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
            >
              Voir détails
            </button>
          `}
        </div>
      `

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: "custom-popup",
      })

      // Handle marker click
      marker.on("click", () => {
        onAkadjaSelect(akadja)
      })

      marker.addTo(mapInstanceRef.current!)
      newMarkers.push(marker)
      bounds.extend([akadja.latitude, akadja.longitude])
    })

    markersRef.current = newMarkers

    // Fit map to show all markers if there are any
    if (akadjaList.length > 0) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [20, 20] })
    }

    // Add global functions for popup buttons
    ;(window as any).selectAkadja = (id: string) => {
      const akadja = akadjaList.find(a => a.id === id)
      if (akadja) {
        onAkadjaSelect(akadja)
      }
    }

    ;(window as any).editAkadja = (id: string) => {
      const akadja = akadjaList.find(a => a.id === id)
      if (akadja && onEditAkadja) {
        onEditAkadja(akadja)
      }
    }

    ;(window as any).deleteAkadja = (id: string) => {
      const akadja = akadjaList.find(a => a.id === id)
      if (akadja && onDeleteAkadja) {
        onDeleteAkadja(akadja)
      }
    }

    return () => {
      // Clean up global functions
      delete (window as any).selectAkadja
      delete (window as any).editAkadja
      delete (window as any).deleteAkadja
    }
  }, [akadjaList, isLoaded, onAkadjaSelect, onEditAkadja, onDeleteAkadja, selectedAkadja, isEditing])

  // Highlight selected akadja
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedAkadja) return

    // Find the marker for the selected akadja
    const selectedMarkerIndex = akadjaList.findIndex(a => a.id === selectedAkadja.id)
    if (selectedMarkerIndex !== -1 && markersRef.current[selectedMarkerIndex]) {
      const marker = markersRef.current[selectedMarkerIndex]
      
      // Center map on selected marker
      mapInstanceRef.current.setView([selectedAkadja.latitude, selectedAkadja.longitude], 15)
      
      // Open popup
      marker.openPopup()
    }
  }, [selectedAkadja, akadjaList])

  return (
    <div className="relative">
      <div
        ref={mapRef}
        className={`h-96 lg:h-[600px] w-full rounded-lg ${isAddingMode ? 'cursor-crosshair' : ''}`}
        style={{ minHeight: "400px" }}
      />
      
      {/* Admin Controls */}
      {isEditing && (
        <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-lg z-[1000]">
          <div className="flex flex-col gap-2">
            <Button
              size="sm"
              color={isAddingMode ? "danger" : "primary"}
              variant={isAddingMode ? "flat" : "solid"}
              startContent={<Plus size={16} />}
              onClick={() => setIsAddingMode(!isAddingMode)}
            >
              {isAddingMode ? "Annuler" : "Ajouter Akadja"}
            </Button>
            {isAddingMode && (
              <p className="text-xs text-gray-600">
                Cliquez sur la carte pour ajouter un akadja
              </p>
            )}
          </div>
        </div>
      )}
      
      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg z-[1000] max-w-xs">
        <h4 className="font-semibold text-sm mb-2">Légende</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            <span>Nouveau</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
            <span>Actif</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white"></div>
            <span>Ancien</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-500 rounded-full border-2 border-white"></div>
            <span>Inactif</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
            <span>Maintenance</span>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-gray-200">
          <div className="text-xs text-gray-600">
            <div>S = Simple, C = Complexe</div>
            <div>T = Temporaire, P = Permanent</div>
          </div>
        </div>
      </div>

      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Chargement de la carte...</p>
          </div>
        </div>
      )}
    </div>
  )
}
