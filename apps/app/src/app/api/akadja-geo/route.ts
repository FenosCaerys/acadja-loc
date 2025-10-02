import { NextRequest, NextResponse } from "next/server"
import fs from 'fs'
import path from 'path'

// GET /api/akadja-geo - Récupérer les données géographiques des akadja
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format') || 'geojson'
    const commune = searchParams.get('commune')
    const type = searchParams.get('type')

    // Lire le fichier de données QGIS
    const dataPath = path.join(process.cwd(), 'public', 'data', 'akadja-data.json')
    
    if (!fs.existsSync(dataPath)) {
      return NextResponse.json(
        { success: false, error: 'Fichier de données non trouvé' },
        { status: 404 }
      )
    }

    const rawData = fs.readFileSync(dataPath, 'utf8')
    const geoData = JSON.parse(rawData) as any

    // Appliquer les filtres si nécessaire
    let filteredFeatures = geoData.features

    if (commune) {
      filteredFeatures = filteredFeatures.filter((feature: any) => 
        feature.properties.commune === commune
      )
    }

    if (type) {
      filteredFeatures = filteredFeatures.filter((feature: any) => 
        feature.properties.type === type
      )
    }

    if (format === 'geojson') {
      // Retourner au format GeoJSON
      const filteredGeoJson = {
        type: 'FeatureCollection',
        features: filteredFeatures
      }

      return NextResponse.json(filteredGeoJson)
    } else {
      // Retourner au format simple
      return NextResponse.json({
        success: true,
        data: filteredFeatures,
        count: filteredFeatures.length
      })
    }

  } catch (error) {
    console.error('Erreur lors de la récupération des akadja géographiques:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Erreur lors de la récupération des données',
        details: error instanceof Error ? error.message : 'Erreur inconnue'
      },
      { status: 500 }
    )
  }
}

// POST /api/akadja-geo - Ajouter un nouvel akadja
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as any
    
    // Validation des données requises
    if (!body.properties?.nom || !body.properties?.type || !body.properties?.commune || !body.properties?.superficie || !body.geometry) {
      return NextResponse.json(
        { success: false, error: 'Champs requis manquants: nom, type, commune, superficie, geometry' },
        { status: 400 }
      )
    }

    // Lire le fichier de données existant
    const dataPath = path.join(process.cwd(), 'public', 'data', 'akadja-data.json')
    
    if (!fs.existsSync(dataPath)) {
      return NextResponse.json(
        { success: false, error: 'Fichier de données non trouvé' },
        { status: 404 }
      )
    }

    const rawData = fs.readFileSync(dataPath, 'utf8')
    const geoData = JSON.parse(rawData) as any

    // Générer un nouvel ID unique
    const existingIds = geoData.features.map((f: any) => f.properties.id || 0)
    const newId = Math.max(...existingIds, 0) + 1

    // Préparer le nouvel akadja
    const newAkadja = {
      type: "Feature",
      properties: {
        id: newId,
        nom: body.properties.nom,
        type: body.properties.type,
        commune: body.properties.commune,
        village: body.properties.village || "Non renseigné",
        departement: body.properties.departement || "Atlantique",
        proprietaire: body.properties.proprietaire || "Non renseigné",
        agent: body.properties.agent || "Non renseigné",
        superficie: body.properties.superficie,
        superficieHa: body.properties.superficie / 10000,
        autres: body.properties.autres || "",
        photos: body.properties.photos || "",
        dateInstallation: body.properties.dateInstallation || new Date().toISOString().split('T')[0]
      },
      geometry: body.geometry
    }

    // Ajouter le nouvel akadja aux données
    geoData.features.push(newAkadja)

    // Sauvegarder le fichier mis à jour
    fs.writeFileSync(dataPath, JSON.stringify(geoData, null, 2), 'utf8')

    return NextResponse.json({
      success: true,
      data: newAkadja,
      message: "Akadja ajouté avec succès"
    })

  } catch (error) {
    console.error('Erreur lors de l\'ajout de l\'akadja:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Erreur lors de l\'ajout',
        details: error instanceof Error ? error.message : 'Erreur inconnue'
      },
      { status: 500 }
    )
  }
}
