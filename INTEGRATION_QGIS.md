# Intégration des données QGIS dans l'application Akadja

## Vue d'ensemble

Cette intégration permet d'utiliser les données géographiques exportées depuis QGIS dans l'application Next.js Akadja. Les données incluent 976 akadja avec leurs polygones exacts et leurs métadonnées.

## Sources de données

### 1. Données QGIS (Nouvelles - Recommandées)
- **Fichier source** : `qgis2web_2025_09_30-18_28_18_022418/data/Acadja_numerise_5.js`
- **Format** : GeoJSON avec polygones MultiPolygon
- **Nombre d'akadja** : 976
- **Superficie totale** : ~106 hectares
- **Localisation** : `/apps/app/public/data/akadja-data.json`

### 2. Base de données (Ancien système)
- **Source** : API REST `/api/akadja`
- **Format** : Points avec coordonnées latitude/longitude
- **Utilisation** : Système de gestion administratif

## Structure des données QGIS

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "id": 0,
        "nom": "Inédit",
        "type": "Grand Acadja",
        "departement": "ATLANTIQUE",
        "commune": "So-Ava",
        "village": "Non renseigner",
        "date": "1899-12-30",
        "agent": "Inédit",
        "superficie": 38701.148,
        "proprietaire": "Inédit",
        "autres": "Lac nokoue",
        "photos": "..."
      },
      "geometry": {
        "type": "MultiPolygon",
        "coordinates": [...]
      }
    }
  ]
}
```

## Composants créés

### 1. Hook de données : `useAkadjaGeoData.ts`
- Charge les données GeoJSON depuis `/data/akadja-data.json`
- Gère les états de chargement et d'erreur
- Type-safe avec interfaces TypeScript

### 2. Composant carte : `AkadjaGeoMap.tsx`
- Affiche les polygones des akadja avec Leaflet
- Popups informatifs avec détails complets
- Légende interactive
- Support des couches satellite et OpenStreetMap

### 3. Page de démonstration : `/carte-qgis`
- Interface complète pour visualiser les données QGIS
- Panneau de détails interactif
- Statistiques en temps réel

### 4. Composant de statut : `DataSourceStatus.tsx`
- Vérifie la disponibilité des deux sources de données
- Affiche les statistiques comparatives
- Recommandations d'utilisation

## Utilisation

### Accès à la carte QGIS
1. **Via l'admin** : Bouton "Carte QGIS" dans `/fr/admin/akadja`
2. **Direct** : URL `/fr/carte-qgis`

### Intégration dans une page personnalisée
```tsx
import AkadjaGeoMap from "@/components/akadja/AkadjaGeoMap"
import { useAkadjaGeoData } from "@/hooks/useAkadjaGeoData"

export default function MaPage() {
  const { data, loading, error } = useAkadjaGeoData()
  
  return (
    <AkadjaGeoMap 
      height="h-[500px]"
      onAkadjaSelect={(akadja) => console.log(akadja)}
    />
  )
}
```

## Scripts utilitaires

### Extraction des données QGIS
```bash
node scripts/extract-akadja-final.js
```
- Lit le fichier QGIS original
- Nettoie et formate les données
- Génère le fichier JSON pour l'application

## Avantages des données QGIS

1. **Précision géographique** : Polygones exacts vs points approximatifs
2. **Données complètes** : 976 akadja vs données partielles en base
3. **Métadonnées riches** : Superficie, type, commune, propriétaire, etc.
4. **Visualisation avancée** : Formes réelles des akadja sur la carte
5. **Performance** : Chargement direct depuis fichier statique

## Migration recommandée

Pour utiliser pleinement les données QGIS :

1. **Phase 1** (Actuelle) : Coexistence des deux systèmes
2. **Phase 2** : Migration des données QGIS vers la base PostgreSQL
3. **Phase 3** : Remplacement complet de l'ancien système

## Fichiers modifiés/créés

### Nouveaux fichiers
- `src/hooks/useAkadjaGeoData.ts`
- `src/components/akadja/AkadjaGeoMap.tsx`
- `src/app/[lang]/(protected)/carte-qgis/page.tsx`
- `src/components/admin/DataSourceStatus.tsx`
- `src/utils/checkAkadjaData.ts`
- `apps/app/public/data/akadja-data.json`
- `scripts/extract-akadja-final.js`

### Fichiers modifiés
- `src/app/[lang]/(protected)/admin/akadja/page.tsx` : Ajout du bouton et du statut

## Prochaines étapes

1. Tester l'application complète
2. Optimiser les performances si nécessaire
3. Ajouter des filtres avancés sur la carte QGIS
4. Intégrer les données QGIS dans la base de données (optionnel)
5. Créer des API pour synchroniser les deux systèmes
