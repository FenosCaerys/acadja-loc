"use client"

import { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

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
    name?: string
    username?: string
    email?: string
  }
}

interface AkadjaMapProps {
  akadjaList: Akadja[]
  selectedAkadja: Akadja | null
  onAkadjaSelect: (akadja: Akadja | null) => void
}

export default function AkadjaMap({ akadjaList, selectedAkadja, onAkadjaSelect }: AkadjaMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Custom icons for different statuses
  const getMarkerIcon = (status: string) => {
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

    const iconSize = 25

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="
          background-color: ${color};
          width: ${iconSize}px;
          height: ${iconSize}px;
          border-radius: 50%;
          border: 3px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 12px;
        ">
          A
        </div>
      `,
      iconSize: [iconSize, iconSize],
      iconAnchor: [iconSize / 2, iconSize / 2],
    })
  }

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Default center (you can adjust these coordinates to your lake location)
    const defaultCenter: [number, number] = [6.3703, 2.3912] // Cotonou, Benin as default
    
    const map = L.map(mapRef.current).setView(defaultCenter, 10)

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map)

    mapInstanceRef.current = map
    setIsLoaded(true)

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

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
      const marker = L.marker([akadja.latitude, akadja.longitude], {
        icon: getMarkerIcon(akadja.status),
      })

      // Create popup content
      const popupContent = `
        <div class="p-2 min-w-[200px]">
          <h3 class="font-semibold text-lg mb-2">${akadja.name}</h3>
          ${akadja.description ? `<p class="text-sm text-gray-600 mb-2">${akadja.description}</p>` : ""}
          <div class="space-y-1 text-sm">
            <div class="flex justify-between">
              <span class="text-gray-500">Statut:</span>
              <span class="font-medium">${akadja.status}</span>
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
          <button 
            onclick="window.selectAkadja('${akadja.id}')"
            class="mt-3 w-full bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Voir détails
          </button>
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

    // Add global function for popup button
    ;(window as any).selectAkadja = (id: string) => {
      const akadja = akadjaList.find(a => a.id === id)
      if (akadja) {
        onAkadjaSelect(akadja)
      }
    }

    return () => {
      // Clean up global function
      delete (window as any).selectAkadja
    }
  }, [akadjaList, isLoaded, onAkadjaSelect])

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
        className="h-96 lg:h-[600px] w-full rounded-lg"
        style={{ minHeight: "400px" }}
      />
      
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
