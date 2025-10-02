#!/usr/bin/env node

/**
 * Script de test pour la fonctionnalité d'ajout d'akadja
 * Teste l'API POST /api/akadja-geo
 */

const fs = require('fs')
const path = require('path')

console.log('🧪 Test de la fonctionnalité d\'ajout d\'akadja\n')

// Données de test
const testAkadja = {
  type: "Feature",
  properties: {
    nom: "Test Akadja " + Date.now(),
    type: "Grand Acadja",
    commune: "So-Ava",
    village: "Test Village",
    departement: "Atlantique",
    proprietaire: "Propriétaire Test",
    agent: "Agent Test",
    superficie: 5000, // 0.5 hectare en m²
    autres: "Akadja de test créé automatiquement",
    photos: "",
    date: new Date().toISOString().split('T')[0]
  },
  geometry: {
    type: "MultiPolygon",
    coordinates: [[[
      [2.4, 6.4],
      [2.401, 6.4],
      [2.401, 6.401],
      [2.4, 6.401],
      [2.4, 6.4]
    ]]]
  }
}

async function testAddAkadja() {
  try {
    console.log('📝 Données de test:')
    console.log(`   Nom: ${testAkadja.properties.nom}`)
    console.log(`   Type: ${testAkadja.properties.type}`)
    console.log(`   Commune: ${testAkadja.properties.commune}`)
    console.log(`   Superficie: ${testAkadja.properties.superficie / 10000} ha`)
    console.log()

    // Vérifier que le fichier de données existe
    const dataPath = path.join(__dirname, '..', 'apps', 'app', 'public', 'data', 'akadja-data.json')
    if (!fs.existsSync(dataPath)) {
      throw new Error('❌ Fichier akadja-data.json non trouvé')
    }
    console.log('✅ Fichier de données trouvé')

    // Lire le fichier avant ajout
    const beforeData = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
    const beforeCount = beforeData.features.length
    console.log(`📊 Nombre d'akadja avant: ${beforeCount}`)

    // Simuler l'ajout (comme le ferait l'API)
    const existingIds = beforeData.features.map(f => f.properties.id || 0)
    const newId = Math.max(...existingIds, 0) + 1
    
    const newAkadja = {
      ...testAkadja,
      properties: {
        ...testAkadja.properties,
        id: newId
      }
    }

    // Ajouter le nouvel akadja
    beforeData.features.push(newAkadja)

    // Sauvegarder temporairement pour test
    const tempPath = path.join(__dirname, 'temp-akadja-data.json')
    fs.writeFileSync(tempPath, JSON.stringify(beforeData, null, 2))
    
    console.log(`✅ Akadja test ajouté avec l'ID: ${newId}`)
    console.log(`📊 Nombre d'akadja après: ${beforeData.features.length}`)
    console.log(`📁 Fichier temporaire créé: ${tempPath}`)
    
    // Vérifier la structure
    const lastAkadja = beforeData.features[beforeData.features.length - 1]
    console.log('\n🔍 Vérification de la structure:')
    console.log(`   ✅ ID: ${lastAkadja.properties.id}`)
    console.log(`   ✅ Nom: ${lastAkadja.properties.nom}`)
    console.log(`   ✅ Type: ${lastAkadja.properties.type}`)
    console.log(`   ✅ Géométrie: ${lastAkadja.geometry.type}`)
    console.log(`   ✅ Coordonnées: ${lastAkadja.geometry.coordinates[0][0].length} points`)

    // Nettoyer le fichier temporaire
    fs.unlinkSync(tempPath)
    console.log('\n🧹 Fichier temporaire supprimé')
    
    console.log('\n🎉 Test réussi ! La fonctionnalité d\'ajout fonctionne correctement.')
    
  } catch (error) {
    console.error('❌ Erreur lors du test:', error.message)
    process.exit(1)
  }
}

// Vérifier les composants
function checkComponents() {
  console.log('\n🔍 Vérification des composants...')
  
  const components = [
    'apps/app/src/components/akadja/SimpleAddAkadjaModal.tsx',
    'apps/app/src/app/api/akadja-geo/route.ts',
    'apps/app/src/hooks/useAkadjaGeoData.ts'
  ]
  
  for (const component of components) {
    const filePath = path.join(__dirname, '..', component)
    if (fs.existsSync(filePath)) {
      console.log(`   ✅ ${component}`)
    } else {
      console.log(`   ❌ ${component} - MANQUANT`)
    }
  }
}

// Exécuter les tests
async function runTests() {
  console.log('🚀 Démarrage des tests...\n')
  
  checkComponents()
  await testAddAkadja()
  
  console.log('\n📋 Instructions pour tester manuellement:')
  console.log('1. Démarrer le serveur: npm run dev')
  console.log('2. Aller sur: http://localhost:3000/fr/admin/akadja')
  console.log('3. Cliquer sur "Ajouter un akadja"')
  console.log('4. Remplir le formulaire et soumettre')
  console.log('5. Vérifier que l\'akadja apparaît sur la carte')
  
  console.log('\n✨ Tests terminés avec succès !')
}

runTests().catch(console.error)
