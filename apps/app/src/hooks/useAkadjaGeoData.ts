import { useState, useEffect } from 'react'

export interface AkadjaGeoFeature {
  type: 'Feature'
  properties: {
    id: number
    nom: string
    type: string
    departement: string
    commune: string
    village: string
    date: string | null
    agent: string
    superficie: number
    proprietaire: string
    autres: string
    photos: string
  }
  geometry: {
    type: 'MultiPolygon'
    coordinates: number[][][][]
  }
}

export interface AkadjaGeoData {
  type: 'FeatureCollection'
  features: AkadjaGeoFeature[]
}

export function useAkadjaGeoData() {
  const [data, setData] = useState<AkadjaGeoData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = async () => {
    try {
      setLoading(true)
      
      // Essayer d'abord l'API de base de données
      let response = await fetch('/api/akadja-geo?format=geojson')
      
      // Si l'API échoue, utiliser le fichier statique comme fallback
      if (!response.ok) {
        console.warn('API akadja-geo non disponible, utilisation du fichier statique')
        response = await fetch('/data/akadja-data.json', {
          headers: {
            'Cache-Control': 'no-cache'
          }
        })
      }
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`)
      }
      
      const geoData = await response.json() as AkadjaGeoData
      setData(geoData)
      setError(null)
    } catch (err) {
      console.error('Erreur lors du chargement des données akadja:', err)
      setError(err instanceof Error ? err.message : 'Erreur inconnue')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  // Fonction de rafraîchissement
  const refetch = () => {
    loadData()
  }

  return { data, loading, error, refetch }
}
