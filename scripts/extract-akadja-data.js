const fs = require('fs');
const path = require('path');

// Lire le fichier QGIS
const qgisFilePath = path.join(__dirname, '..', 'qgis2web_2025_09_30-18_28_18_022418', 'data', 'Acadja_numerise_5.js');
const content = fs.readFileSync(qgisFilePath, 'utf8');

// Extraire les données JSON
const jsonStart = content.indexOf('var json_Acadja_numerise_5 = ') + 'var json_Acadja_numerise_5 = '.length;
const jsonEnd = content.lastIndexOf(';');
const jsonString = content.substring(jsonStart, jsonEnd);

let geoJsonData;
try {
    geoJsonData = JSON.parse(jsonString);
} catch (error) {
    console.error('Erreur lors du parsing JSON:', error.message);
    console.log('Début du contenu:', jsonString.substring(0, 200));
    process.exit(1);
}

console.log('=== ANALYSE DES DONNÉES AKADJA ===');
console.log(`Nombre total d'akadja: ${geoJsonData.features.length}`);
console.log('\n=== STRUCTURE D\'UN AKADJA ===');
console.log(JSON.stringify(geoJsonData.features[0], null, 2));

console.log('\n=== PROPRIÉTÉS DISPONIBLES ===');
const properties = Object.keys(geoJsonData.features[0].properties);
console.log(properties);

console.log('\n=== TYPES D\'AKADJA UNIQUES ===');
const types = [...new Set(geoJsonData.features.map(f => f.properties['Type Acadj']))];
console.log(types);

console.log('\n=== COMMUNES UNIQUES ===');
const communes = [...new Set(geoJsonData.features.map(f => f.properties.Commune))];
console.log(communes);

// Sauvegarder les données nettoyées
const cleanData = {
    type: 'FeatureCollection',
    features: geoJsonData.features.map(feature => ({
        type: 'Feature',
        properties: {
            id: feature.properties.id,
            nom: feature.properties['Nom Acadja'],
            type: feature.properties['Type Acadj'],
            departement: feature.properties.Depart,
            commune: feature.properties.Commune,
            village: feature.properties.Village,
            date: feature.properties.Date,
            agent: feature.properties['Nom Agent'],
            superficie: feature.properties.Super,
            proprietaire: feature.properties.Propietair,
            autres: feature.properties.Autres,
            photos: feature.properties.Photos
        },
        geometry: feature.geometry
    }))
};

// Sauvegarder dans le dossier de l'app
const outputPath = path.join(__dirname, '..', 'apps', 'app', 'public', 'data', 'akadja-data.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(cleanData, null, 2));

console.log(`\n=== DONNÉES SAUVEGARDÉES ===`);
console.log(`Fichier créé: ${outputPath}`);
console.log(`Taille: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);
