const fs = require('fs')
const path = require('path')

console.log('🔍 Vérification de l\'intégration QGIS...\n')

const checks = []

// 1. Vérifier que le fichier de données existe
const dataPath = path.join(__dirname, '..', 'apps', 'app', 'public', 'data', 'akadja-data.json')
if (fs.existsSync(dataPath)) {
  const stats = fs.statSync(dataPath)
  const sizeMB = (stats.size / 1024 / 1024).toFixed(2)
  checks.push({ name: 'Fichier de données QGIS', status: '✅', details: `${sizeMB} MB` })
  
  // Vérifier le contenu
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
    checks.push({ name: 'Format GeoJSON valide', status: '✅', details: `${data.features?.length || 0} features` })
  } catch (e) {
    checks.push({ name: 'Format GeoJSON valide', status: '❌', details: 'Erreur de parsing' })
  }
} else {
  checks.push({ name: 'Fichier de données QGIS', status: '❌', details: 'Fichier manquant' })
}

// 2. Vérifier les composants créés
const components = [
  'apps/app/src/hooks/useAkadjaGeoData.ts',
  'apps/app/src/components/akadja/AkadjaGeoMap.tsx',
  'apps/app/src/components/admin/DataSourceStatus.tsx',
  'apps/app/src/app/[lang]/(protected)/carte-qgis/page.tsx',
  'apps/app/src/app/api/akadja-geo/route.ts',
  'apps/app/src/utils/checkAkadjaData.ts'
]

components.forEach(comp => {
  const compPath = path.join(__dirname, '..', comp)
  if (fs.existsSync(compPath)) {
    const stats = fs.statSync(compPath)
    checks.push({ name: `Composant ${path.basename(comp)}`, status: '✅', details: `${stats.size} bytes` })
  } else {
    checks.push({ name: `Composant ${path.basename(comp)}`, status: '❌', details: 'Fichier manquant' })
  }
})

// 3. Vérifier les modifications des fichiers existants
const modifiedFiles = [
  'apps/app/src/app/[lang]/(protected)/admin/akadja/page.tsx',
  'apps/app/src/app/[lang]/(protected)/admin/cartographie/page.tsx',
  'apps/app/prisma/schema.prisma'
]

modifiedFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file)
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf8')
    
    // Vérifications spécifiques
    if (file.includes('akadja/page.tsx')) {
      const hasButton = content.includes('Carte QGIS')
      const hasStatus = content.includes('DataSourceStatus')
      checks.push({ 
        name: 'Page admin akadja modifiée', 
        status: hasButton && hasStatus ? '✅' : '⚠️', 
        details: `Bouton: ${hasButton ? '✅' : '❌'}, Statut: ${hasStatus ? '✅' : '❌'}` 
      })
    }
    
    if (file.includes('cartographie/page.tsx')) {
      const hasGeoMap = content.includes('AkadjaGeoMap')
      checks.push({ 
        name: 'Page cartographie modifiée', 
        status: hasGeoMap ? '✅' : '❌', 
        details: hasGeoMap ? 'Utilise AkadjaGeoMap' : 'Utilise encore AkadjaMap' 
      })
    }
    
    if (file.includes('schema.prisma')) {
      const hasAkadjaGeo = content.includes('model AkadjaGeo')
      const hasAkadjaType = content.includes('enum AkadjaType')
      checks.push({ 
        name: 'Schéma Prisma étendu', 
        status: hasAkadjaGeo && hasAkadjaType ? '✅' : '⚠️', 
        details: `AkadjaGeo: ${hasAkadjaGeo ? '✅' : '❌'}, AkadjaType: ${hasAkadjaType ? '✅' : '❌'}` 
      })
    }
  } else {
    checks.push({ name: `Fichier ${path.basename(file)}`, status: '❌', details: 'Fichier manquant' })
  }
})

// 4. Afficher les résultats
console.log('📋 Résultats de la vérification:\n')

checks.forEach(check => {
  console.log(`${check.status} ${check.name}`)
  if (check.details) {
    console.log(`   └─ ${check.details}`)
  }
})

// 5. Résumé
const passed = checks.filter(c => c.status === '✅').length
const warnings = checks.filter(c => c.status === '⚠️').length
const failed = checks.filter(c => c.status === '❌').length

console.log('\n📊 Résumé:')
console.log(`✅ Réussi: ${passed}`)
console.log(`⚠️  Avertissements: ${warnings}`)
console.log(`❌ Échecs: ${failed}`)

if (failed === 0 && warnings === 0) {
  console.log('\n🎉 Intégration QGIS complète et prête !')
  console.log('\n🚀 Prochaines étapes:')
  console.log('   1. Démarrer l\'application: npm run dev')
  console.log('   2. Tester la carte QGIS: /fr/carte-qgis')
  console.log('   3. Vérifier l\'admin: /fr/admin/akadja')
} else if (failed === 0) {
  console.log('\n✅ Intégration fonctionnelle avec quelques avertissements')
} else {
  console.log('\n❌ Des problèmes ont été détectés, vérifiez les fichiers manquants')
}

console.log('\n📖 Consultez GUIDE_DEPLOIEMENT.md pour plus de détails')
