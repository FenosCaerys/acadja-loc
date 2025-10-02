# Guide de déploiement - Intégration QGIS

## ✅ État actuel de l'intégration

L'intégration des données QGIS est **terminée et fonctionnelle** ! Voici ce qui a été implémenté :

### 🎯 Fonctionnalités disponibles

1. **Carte QGIS interactive** : Affichage des 976 akadja avec leurs vrais polygones
2. **API de données** : Endpoint `/api/akadja-geo` pour servir les données
3. **Interface admin améliorée** : Bouton d'accès et statut des sources de données
4. **Page dédiée** : `/fr/carte-qgis` pour la visualisation complète
5. **Fallback intelligent** : Utilise l'API puis le fichier statique si nécessaire

### 🗂️ Structure des fichiers créés/modifiés

```
apps/app/
├── public/data/
│   └── akadja-data.json                    # Données QGIS (976 akadja)
├── src/
│   ├── hooks/
│   │   └── useAkadjaGeoData.ts            # Hook pour charger les données
│   ├── components/
│   │   ├── akadja/
│   │   │   └── AkadjaGeoMap.tsx           # Composant carte avec polygones
│   │   └── admin/
│   │       └── DataSourceStatus.tsx       # Statut des sources de données
│   ├── utils/
│   │   └── checkAkadjaData.ts             # Utilitaires de vérification
│   ├── app/
│   │   ├── api/akadja-geo/
│   │   │   └── route.ts                   # API pour servir les données
│   │   └── [lang]/(protected)/
│   │       ├── carte-qgis/
│   │       │   └── page.tsx               # Page dédiée QGIS
│   │       └── admin/
│   │           ├── akadja/page.tsx        # Page admin modifiée
│   │           └── cartographie/page.tsx  # Carte remplacée
│   └── prisma/
│       └── schema.prisma                  # Schéma étendu (AkadjaGeo)
└── scripts/
    ├── extract-akadja-final.js            # Script d'extraction QGIS
    └── import-qgis-to-db.js               # Script d'import BDD (futur)
```

## 🚀 Comment tester l'intégration

### 1. Démarrer l'application
```bash
cd apps/app
npm run dev
```

### 2. Accéder aux nouvelles fonctionnalités

#### Via l'administration
1. Aller à `/fr/admin/akadja`
2. Cliquer sur le bouton **"Carte QGIS"** (nouveau)
3. Observer le **statut des sources de données** (nouveau composant)

#### Via la page cartographie
1. Aller à `/fr/admin/cartographie`
2. La carte affiche maintenant les **polygones QGIS** au lieu des points

#### Via la page dédiée
1. Aller directement à `/fr/carte-qgis`
2. Interface complète avec panneau de détails

### 3. Fonctionnalités à tester

#### ✅ Affichage des polygones
- [ ] Les akadja s'affichent comme des polygones colorés
- [ ] Survol : changement de style
- [ ] Clic : popup avec informations détaillées
- [ ] Légende : types d'akadja et statistiques

#### ✅ Données correctes
- [ ] 976 akadja affichés
- [ ] Superficie totale : ~106 hectares
- [ ] Types : Grand/Petit/Moyen Akadja
- [ ] Communes : So-Ava, etc.

#### ✅ Performance
- [ ] Chargement rapide (< 3 secondes)
- [ ] Navigation fluide sur la carte
- [ ] Pas d'erreurs dans la console

## 🔧 Résolution des problèmes courants

### Erreur "window is not defined"
**Solution** : Vérifiez que tous les composants Leaflet utilisent `dynamic()` avec `ssr: false`

### Erreur 404 sur les données
**Solution** : L'API `/api/akadja-geo` fait automatiquement fallback sur le fichier statique

### Données non à jour
**Solution** : Relancez le script d'extraction si nécessaire :
```bash
node scripts/extract-akadja-final.js
```

## 📊 Comparaison des systèmes

| Aspect | Ancien système | Nouveau système QGIS |
|--------|---------------|---------------------|
| **Géométrie** | Points (lat/lng) | Polygones exacts |
| **Données** | Saisie manuelle | Export QGIS officiel |
| **Nombre** | Variable | 976 akadja |
| **Précision** | Approximative | Haute précision |
| **Superficie** | Non disponible | Calculée automatiquement |
| **Performance** | API dynamique | Fichier statique + API |

## 🔮 Prochaines étapes (optionnelles)

### Phase 1 : Migration base de données
```bash
# 1. Générer le client Prisma avec le nouveau schéma
npx prisma generate

# 2. Créer la migration
npx prisma migrate dev --name add-akadja-geo

# 3. Importer les données QGIS
node scripts/import-qgis-to-db.js
```

### Phase 2 : Fonctionnalités avancées
- [ ] Filtres par commune/type sur la carte
- [ ] Édition des polygones dans l'admin
- [ ] Export des données modifiées
- [ ] Synchronisation bidirectionnelle avec QGIS

### Phase 3 : Optimisations
- [ ] Cache des données géographiques
- [ ] Compression des polygones
- [ ] Tiles vectorielles pour de meilleures performances

## 🎉 Résumé

**L'intégration QGIS est complète et fonctionnelle !**

✅ **Les données QGIS sont maintenant enregistrées et utilisées** dans votre application Next.js
✅ **La carte affiche les vrais polygones** au lieu de simples points  
✅ **976 akadja avec leurs formes exactes** sont disponibles
✅ **Interface admin améliorée** avec accès direct et statut des données
✅ **Fallback intelligent** assure la disponibilité des données

Vous pouvez maintenant visualiser avec précision la localisation et la forme réelle des akadja sur le lac Nokoué !
