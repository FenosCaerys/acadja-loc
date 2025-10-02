const { PrismaClient } = require('@prisma/client')
const fs = require('fs')
const path = require('path')

const prisma = new PrismaClient()

// Fonction pour convertir le type QGIS en enum Prisma
function convertAkadjaType(qgisType) {
  switch (qgisType) {
    case 'Grand Acadja':
      return 'GRAND_ACADJA'
    case 'Petit Acadja':
      return 'PETIT_ACADJA'
    case 'Moyen Acadja':
      return 'MOYEN_ACADJA'
    default:
      return 'GRAND_ACADJA' // Par défaut
  }
}

// Fonction pour calculer le centroïde d'un polygone
function calculateCentroid(coordinates) {
  // Prendre le premier polygone du MultiPolygon
  const polygon = coordinates[0][0]
  
  let x = 0, y = 0
  const n = polygon.length - 1 // Exclure le dernier point (identique au premier)
  
  for (let i = 0; i < n; i++) {
    x += polygon[i][0]
    y += polygon[i][1]
  }
  
  return {
    type: 'Point',
    coordinates: [x / n, y / n]
  }
}

// Fonction pour valider et parser une date
function parseDate(dateString) {
  if (!dateString || dateString === '1899-12-30') {
    return null // Date invalide ou par défaut
  }
  
  const date = new Date(dateString)
  if (isNaN(date.getTime())) {
    return null
  }
  
  // Vérifier que la date est raisonnable (après 1900, avant 2100)
  const year = date.getFullYear()
  if (year < 1900 || year > 2100) {
    return null
  }
  
  return date
}

async function importQgisData() {
  try {
    console.log('🚀 Début de l\'importation des données QGIS...')
    
    // Lire le fichier de données QGIS
    const dataPath = path.join(__dirname, '..', 'apps', 'app', 'public', 'data', 'akadja-data.json')
    
    if (!fs.existsSync(dataPath)) {
      throw new Error(`Fichier de données non trouvé: ${dataPath}`)
    }
    
    const rawData = fs.readFileSync(dataPath, 'utf8')
    const geoData = JSON.parse(rawData)
    
    console.log(`📊 ${geoData.features.length} akadja trouvés dans le fichier QGIS`)
    
    // Vérifier si des données existent déjà
    const existingCount = await prisma.akadjaGeo.count()
    if (existingCount > 0) {
      console.log(`⚠️  ${existingCount} akadja existent déjà en base. Suppression...`)
      await prisma.akadjaGeo.deleteMany({})
    }
    
    let imported = 0
    let errors = 0
    
    // Importer chaque akadja
    for (const feature of geoData.features) {
      try {
        const props = feature.properties
        
        // Calculer le centroïde
        const centroid = calculateCentroid(feature.geometry.coordinates)
        
        // Calculer la superficie en hectares
        const superficieHa = props.superficie / 10000
        
        // Parser la date
        const dateInstallation = parseDate(props.date)
        
        await prisma.akadjaGeo.create({
          data: {
            qgisId: props.id,
            nom: props.nom || 'Non renseigné',
            type: convertAkadjaType(props.type),
            departement: props.departement || 'Non renseigné',
            commune: props.commune || 'Non renseigné',
            village: props.village || 'Non renseigné',
            geometry: feature.geometry,
            centroid: centroid,
            superficie: props.superficie || 0,
            superficieHa: superficieHa,
            proprietaire: props.proprietaire && props.proprietaire !== 'Inédit' ? props.proprietaire : null,
            agent: props.agent && props.agent !== 'Inédit' ? props.agent : null,
            dateInstallation: dateInstallation,
            autres: props.autres || null,
            photos: props.photos || null,
            isActive: true,
            isPublic: true,
            isVerified: false // À vérifier par un admin
          }
        })
        
        imported++
        
        if (imported % 100 === 0) {
          console.log(`📥 ${imported} akadja importés...`)
        }
        
      } catch (error) {
        console.error(`❌ Erreur lors de l'importation de l'akadja ID ${feature.properties.id}:`, error.message)
        errors++
      }
    }
    
    console.log(`\n✅ Importation terminée !`)
    console.log(`📊 Statistiques:`)
    console.log(`   - Importés avec succès: ${imported}`)
    console.log(`   - Erreurs: ${errors}`)
    console.log(`   - Total traités: ${imported + errors}`)
    
    // Afficher quelques statistiques
    const stats = await prisma.akadjaGeo.groupBy({
      by: ['type'],
      _count: {
        id: true
      },
      _sum: {
        superficieHa: true
      }
    })
    
    console.log(`\n📈 Répartition par type:`)
    stats.forEach(stat => {
      console.log(`   - ${stat.type}: ${stat._count.id} akadja (${stat._sum.superficieHa?.toFixed(1)} ha)`)
    })
    
    const communeStats = await prisma.akadjaGeo.groupBy({
      by: ['commune'],
      _count: {
        id: true
      },
      orderBy: {
        _count: {
          id: 'desc'
        }
      },
      take: 5
    })
    
    console.log(`\n🏘️  Top 5 des communes:`)
    communeStats.forEach(stat => {
      console.log(`   - ${stat.commune}: ${stat._count.id} akadja`)
    })
    
  } catch (error) {
    console.error('💥 Erreur lors de l\'importation:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter l'importation
importQgisData()
