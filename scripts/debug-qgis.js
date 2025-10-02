const fs = require('fs');
const path = require('path');

const qgisFilePath = path.join(__dirname, '..', 'qgis2web_2025_09_30-18_28_18_022418', 'data', 'Acadja_numerise_5.js');

console.log('Chemin du fichier:', qgisFilePath);
console.log('Le fichier existe:', fs.existsSync(qgisFilePath));

if (fs.existsSync(qgisFilePath)) {
    const content = fs.readFileSync(qgisFilePath, 'utf8');
    console.log('Taille du fichier:', content.length);
    console.log('Premiers 300 caractères:');
    console.log(content.substring(0, 300));
    console.log('\nDerniers 100 caractères:');
    console.log(content.substring(content.length - 100));
}
