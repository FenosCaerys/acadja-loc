const fs = require('fs');
const path = require('path');

try {
    // Lire le fichier QGIS
    const qgisFilePath = path.join(__dirname, '..', 'qgis2web_2025_09_30-18_28_18_022418', 'data', 'Acadja_numerise_5.js');
    const content = fs.readFileSync(qgisFilePath, 'utf8');
    
    console.log('Fichier lu avec succès, taille:', content.length);
    
    // Utiliser eval pour charger la variable
    eval(content);
    
    // Maintenant json_Acadja_numerise_5 est disponible
    console.log('=== ANALYSE DES DONNÉES AKADJA ===');
    console.log(`Nombre total d'akadja: ${json_Acadja_numerise_5.features.length}`);
    
    // Analyser le premier élément
    const firstFeature = json_Acadja_numerise_5.features[0];
    console.log('\n=== PROPRIÉTÉS DISPONIBLES ===');
    console.log(Object.keys(firstFeature.properties));
    
    console.log('\n=== EXEMPLE D\'AKADJA ===');
    console.log('ID:', firstFeature.properties.id);
    console.log('Nom:', firstFeature.properties['Nom Acadja']);
    console.log('Type:', firstFeature.properties['Type Acadj']);
    console.log('Commune:', firstFeature.properties.Commune);
    console.log('Superficie:', firstFeature.properties.Super);
    console.log('Géométrie:', firstFeature.geometry.type);
    
    // Analyser les types d'akadja
    console.log('\n=== TYPES D\'AKADJA UNIQUES ===');
    const types = [...new Set(json_Acadja_numerise_5.features.map(f => f.properties['Type Acadj']))];
    console.log(types);
    
    // Analyser les communes
    console.log('\n=== COMMUNES UNIQUES ===');
    const communes = [...new Set(json_Acadja_numerise_5.features.map(f => f.properties.Commune))];
    console.log(communes);
    
    // Créer les données nettoyées pour Next.js
    const cleanData = {
        type: 'FeatureCollection',
        features: json_Acadja_numerise_5.features.map(feature => ({
            type: 'Feature',
            properties: {
                id: parseInt(feature.properties.id),
                nom: feature.properties['Nom Acadja'] || 'Non renseigné',
                type: feature.properties['Type Acadj'] || 'Non renseigné',
                departement: feature.properties.Depart || 'Non renseigné',
                commune: feature.properties.Commune || 'Non renseigné',
                village: feature.properties.Village || 'Non renseigné',
                date: feature.properties.Date || null,
                agent: feature.properties['Nom Agent'] || 'Non renseigné',
                superficie: parseFloat(feature.properties.Super) || 0,
                proprietaire: feature.properties.Propietair || 'Non renseigné',
                autres: feature.properties.Autres || '',
                photos: feature.properties.Photos || ''
            },
            geometry: feature.geometry
        }))
    };
    
    // Créer le dossier de destination
    const outputDir = path.join(__dirname, '..', 'apps', 'app', 'public', 'data');
    fs.mkdirSync(outputDir, { recursive: true });
    
    // Sauvegarder les données
    const outputPath = path.join(outputDir, 'akadja-data.json');
    fs.writeFileSync(outputPath, JSON.stringify(cleanData, null, 2));
    
    console.log(`\n=== DONNÉES SAUVEGARDÉES ===`);
    console.log(`Fichier créé: ${outputPath}`);
    console.log(`Taille: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`Nombre d'akadja exportés: ${cleanData.features.length}`);
    
} catch (error) {
    console.error('Erreur:', error.message);
    console.error(error.stack);
}
