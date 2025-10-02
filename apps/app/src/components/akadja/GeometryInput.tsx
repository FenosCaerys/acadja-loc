"use client"

import { useState, useEffect } from "react"
import { Card, CardBody, CardHeader } from "@nextui-org/card"
import { Button } from "@nextui-org/button"
import { Input } from "@nextui-org/input"
import { Select, SelectItem } from "@nextui-org/select"
import { Tabs, Tab } from "@nextui-org/tabs"
import { Textarea } from "@nextui-org/input"
import { MapPin, Square, Edit3 } from "lucide-react"

export interface GeometryData {
  type: 'MultiPolygon'
  coordinates: number[][][][]
}

interface GeometryInputProps {
  value?: GeometryData
  onChange: (geometry: GeometryData) => void
  centerLat?: number
  centerLng?: number
  superficie?: number
}

export default function GeometryInput({ 
  value, 
  onChange, 
  centerLat = 6.4, 
  centerLng = 2.4,
  superficie = 0.5 
}: GeometryInputProps) {
  const [activeTab, setActiveTab] = useState<string>("simple")
  const [coordinates, setCoordinates] = useState("")
  const [simpleData, setSimpleData] = useState({
    latitude: centerLat.toString(),
    longitude: centerLng.toString(),
    superficie: superficie.toString()
  })

  // Générer un polygone simple à partir d'un point central et d'une superficie
  const generateSimplePolygon = (lat: number, lng: number, area: number): GeometryData => {
    // Calculer le rayon approximatif pour la superficie donnée (en hectares)
    const radius = Math.sqrt(area * 10000) / (2 * Math.PI) // Convertir ha en m² puis calculer rayon
    const degreeOffset = radius / 111320 // Conversion approximative mètres vers degrés

    const coordinates = [[
      [lng - degreeOffset, lat - degreeOffset],
      [lng + degreeOffset, lat - degreeOffset],
      [lng + degreeOffset, lat + degreeOffset],
      [lng - degreeOffset, lat + degreeOffset],
      [lng - degreeOffset, lat - degreeOffset] // Fermer le polygone
    ]]

    return {
      type: "MultiPolygon",
      coordinates: [coordinates]
    }
  }

  // Mettre à jour la géométrie quand les données simples changent
  useEffect(() => {
    if (activeTab === "simple") {
      const lat = parseFloat(simpleData.latitude)
      const lng = parseFloat(simpleData.longitude)
      const area = parseFloat(simpleData.superficie)

      if (!isNaN(lat) && !isNaN(lng) && !isNaN(area) && area > 0) {
        const geometry = generateSimplePolygon(lat, lng, area)
        onChange(geometry)
      }
    }
  }, [simpleData, activeTab, onChange])

  // Parser les coordonnées manuelles
  const parseCoordinatesText = (text: string): GeometryData | null => {
    try {
      // Essayer de parser comme JSON
      const parsed = JSON.parse(text) as any
      if (parsed.type === "MultiPolygon" && Array.isArray(parsed.coordinates)) {
        return parsed as GeometryData
      }
      
      // Essayer de parser comme liste de coordonnées simples
      const lines = text.trim().split('\n')
      const coords: number[][] = []
      
      for (const line of lines) {
        const parts = line.trim().split(/[,\s]+/)
        if (parts.length >= 2) {
          const lng = parseFloat(parts[0])
          const lat = parseFloat(parts[1])
          if (!isNaN(lng) && !isNaN(lat)) {
            coords.push([lng, lat])
          }
        }
      }
      
      if (coords.length >= 3) {
        // Fermer le polygone si nécessaire
        if (coords[0][0] !== coords[coords.length - 1][0] || 
            coords[0][1] !== coords[coords.length - 1][1]) {
          coords.push([...coords[0]])
        }
        
        return {
          type: "MultiPolygon",
          coordinates: [[coords]]
        }
      }
    } catch (error) {
      console.error("Erreur de parsing:", error)
    }
    return null
  }

  const handleCoordinatesSubmit = () => {
    const geometry = parseCoordinatesText(coordinates)
    if (geometry) {
      onChange(geometry)
    }
  }

  const handleMapGeometry = (geometry: GeometryData) => {
    onChange(geometry)
  }

  // Formater les coordonnées pour l'affichage
  const formatCoordinates = (geom?: GeometryData): string => {
    if (!geom || !geom.coordinates[0] || !geom.coordinates[0][0]) return ""
    
    return geom.coordinates[0][0]
      .map(coord => `${coord[0]}, ${coord[1]}`)
      .join('\n')
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold">Définition de la géométrie</h3>
      </CardHeader>
      <CardBody>
        <Tabs 
          selectedKey={activeTab} 
          onSelectionChange={(key) => setActiveTab(key as string)}
          className="w-full"
        >
          <Tab
            key="simple"
            title={
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Point + Superficie
              </div>
            }
          >
            <div className="space-y-4 mt-4">
              <p className="text-sm text-gray-600">
                Saisissez un point central et une superficie. Un polygone carré sera généré automatiquement.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Latitude"
                  type="number"
                  step="0.000001"
                  value={simpleData.latitude}
                  onChange={(e) => setSimpleData(prev => ({ ...prev, latitude: e.target.value }))}
                />
                <Input
                  label="Longitude"
                  type="number"
                  step="0.000001"
                  value={simpleData.longitude}
                  onChange={(e) => setSimpleData(prev => ({ ...prev, longitude: e.target.value }))}
                />
                <Input
                  label="Superficie (ha)"
                  type="number"
                  step="0.01"
                  min="0"
                  value={simpleData.superficie}
                  onChange={(e) => setSimpleData(prev => ({ ...prev, superficie: e.target.value }))}
                />
              </div>
            </div>
          </Tab>

          <Tab
            key="coordinates"
            title={
              <div className="flex items-center gap-2">
                <Edit3 className="h-4 w-4" />
                Coordonnées manuelles
              </div>
            }
          >
            <div className="space-y-4 mt-4">
              <p className="text-sm text-gray-600">
                Saisissez les coordonnées du polygone. Format : longitude, latitude (une paire par ligne)
              </p>
              
              <Textarea
                label="Coordonnées"
                placeholder={`2.39536, 6.44261
2.39421, 6.44386
2.39547, 6.44508
2.39678, 6.44403`}
                value={coordinates}
                onChange={(e) => setCoordinates(e.target.value)}
                minRows={6}
              />
              
              <Button 
                color="primary" 
                onClick={handleCoordinatesSubmit}
                isDisabled={!coordinates.trim()}
              >
                Appliquer les coordonnées
              </Button>
            </div>
          </Tab>

          <Tab
            key="map"
            title={
              <div className="flex items-center gap-2">
                <Square className="h-4 w-4" />
                Dessiner sur carte
              </div>
            }
          >
            <div className="space-y-4 mt-4">
              <p className="text-sm text-gray-600">
                Dessinez directement sur la carte pour définir la forme de l'akadja.
              </p>
              
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-600">Éditeur de carte disponible prochainement</p>
              </div>
            </div>
          </Tab>
        </Tabs>

        {/* Aperçu des coordonnées actuelles */}
        {value && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-2">Géométrie actuelle :</h4>
            <div className="text-xs font-mono bg-white p-2 rounded border max-h-32 overflow-y-auto">
              {formatCoordinates(value)}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  )
}
