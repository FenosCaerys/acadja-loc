"use client"

import { useEffect, useRef } from 'react'

interface GeometryData {
  type: 'MultiPolygon'
  coordinates: number[][][][]
}

interface LeafletGeometryEditorProps {
  center: [number, number]
  geometry?: GeometryData
  onGeometryChange: (geometry: GeometryData) => void
}

export default function LeafletGeometryEditor({ 
  center, 
  geometry, 
  onGeometryChange 
}: LeafletGeometryEditorProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Import dynamique de Leaflet pour éviter les erreurs SSR
    const initMap = async () => {
      if (typeof window === 'undefined' || !mapRef.current) return

      const L = await import('leaflet')
      // Import CSS via require pour éviter les erreurs TypeScript
      require('leaflet/dist/leaflet.css')

      // Fix pour les icônes Leaflet
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      })

      // Initialiser la carte
      const map = L.map(mapRef.current).setView(center, 13)

      // Ajouter les tuiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map)

      // Afficher la géométrie existante si elle existe
      if (geometry && geometry.coordinates && geometry.coordinates[0] && geometry.coordinates[0][0]) {
        try {
          const geoJsonFeature = {
            type: 'Feature' as const,
            properties: {},
            geometry: geometry
          }

          const layer = L.geoJSON(geoJsonFeature, {
            style: {
              color: '#2563eb',
              fillColor: '#3b82f6',
              fillOpacity: 0.3,
              weight: 2
            }
          }).addTo(map)

          // Centrer la carte sur la géométrie
          map.fitBounds(layer.getBounds(), { padding: [10, 10] })
        } catch (error) {
          console.error('Erreur lors du chargement de la géométrie:', error)
        }
      }

      // Ajouter un gestionnaire de clic pour créer un polygone simple
      map.on('click', (e: any) => {
        const { lat, lng } = e.latlng
        
        // Créer un petit polygone carré autour du point cliqué
        const offset = 0.001 // Approximativement 100m
        const coordinates = [[
          [lng - offset, lat - offset],
          [lng + offset, lat - offset],
          [lng + offset, lat + offset],
          [lng - offset, lat + offset],
          [lng - offset, lat - offset]
        ]]

        const newGeometry: GeometryData = {
          type: 'MultiPolygon',
          coordinates: [coordinates]
        }

        onGeometryChange(newGeometry)
      })
    }

    initMap()
  }, [center, geometry, onGeometryChange])

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-600">
        Cliquez sur la carte pour placer un akadja à cet endroit
      </p>
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-lg border"
        style={{ minHeight: '300px' }}
      />
    </div>
  )
}
