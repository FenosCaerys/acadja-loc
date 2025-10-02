# Système de Gestion des Akadja

Un système web pour localiser et gérer les akadja (blocs de pièges à poisson) sur les lacs. Ce projet permet aux utilisateurs de visualiser les akadja sur une carte interactive et aux administrateurs de gérer les données.

## 🐟 Qu'est-ce qu'un Akadja ?

Les akadja sont des structures de pêche traditionnelles constituées de branchages immergés dans les lacs pour attirer et capturer les poissons. Ce système permet de suivre leur localisation, leur état et leurs caractéristiques.

## ✨ Fonctionnalités

### Interface Utilisateur Public
- **Carte interactive** : Visualisation des akadja sur une carte avec Leaflet
- **Filtrage avancé** : Par zone, statut, type d'akadja
- **Détails complets** : Informations détaillées sur chaque akadja
- **Statistiques** : Vue d'ensemble des akadja par statut et zone

### Dashboard Administrateur
- **Gestion CRUD** : Créer, modifier, supprimer des akadja
- **Interface intuitive** : Formulaires modaux avec validation
- **Suivi des modifications** : Logs d'audit des actions admin
- **Statistiques avancées** : Tableaux de bord avec métriques

## 🛠️ Technologies Utilisées

- **Frontend** : Next.js 14, TypeScript, Tailwind CSS, NextUI
- **Backend** : Next.js API Routes, Prisma ORM
- **Base de données** : PostgreSQL
- **Cartes** : Leaflet, React-Leaflet
- **Authentification** : NextAuth.js
- **Validation** : Zod

## 🚀 Installation et Configuration

### Prérequis
- Node.js 18+
- PostgreSQL
- npm ou yarn

### Installation

1. **Cloner le repository**
```bash
git clone <repository-url>
cd akadja
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'environnement**
Créer un fichier `.env` dans `apps/app/` :
```env
# Base de données
DATABASE_PRISMA_URL="postgresql://username:password@localhost:5432/akadja_db?pgbouncer=true&connect_timeout=15"
DATABASE_URL_NON_POOLING="postgresql://username:password@localhost:5432/akadja_db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Admin par défaut
AUTH_ADMIN_EMAIL="admin@akadja.com"
AUTH_ADMIN_PASSWORD="admin123"
```

4. **Configuration de la base de données**
```bash
cd apps/app
npx prisma migrate dev
npx prisma db seed
```

5. **Lancer le serveur de développement**
```bash
npm run dev
```

Le site sera accessible sur `http://localhost:3000`

## 📊 Structure des Données

### Modèle Akadja
- **Informations de base** : Nom, description, coordonnées GPS
- **Localisation** : Zone du lac, détails de localisation
- **Caractéristiques** : Type, statut, taille, profondeur, capacité
- **Gestion** : Propriétaire, dates de maintenance, notes
- **Visibilité** : Public/privé, actif/inactif

### Types d'Akadja
- **SIMPLE** : Structure basique
- **COMPLEXE** : Système élaboré avec plusieurs chambres
- **TEMPORAIRE** : Installation saisonnière
- **PERMANENT** : Structure fixe

### Statuts
- **NOUVEAU** : Récemment installé
- **ANCIEN** : Installation ancienne
- **ACTIF** : En fonctionnement
- **INACTIF** : Hors service
- **MAINTENANCE** : En réparation

### Zones du Lac
- **NORD, SUD, EST, OUEST** : Zones cardinales
- **CENTRE** : Zone centrale
- **LITTORAL** : Zone côtière

## 🔐 Authentification et Rôles

### Utilisateur Public
- Accès à la carte des akadja publics
- Consultation des détails
- Utilisation des filtres

### Administrateur
- Accès complet au dashboard admin
- Gestion CRUD des akadja
- Accès aux logs d'audit
- Gestion de la visibilité des données

## 🗺️ Utilisation de la Carte

### Navigation
- **Zoom** : Molette de la souris ou boutons +/-
- **Déplacement** : Clic et glisser
- **Sélection** : Clic sur un marqueur akadja

### Légende
- **Couleurs des marqueurs** : Selon le statut
  - 🟢 Vert : Nouveau
  - 🔵 Bleu : Actif
  - 🟡 Jaune : Ancien
  - ⚫ Gris : Inactif
  - 🔴 Rouge : Maintenance

- **Taille des marqueurs** : Selon le type
  - Plus grand : Complexe
  - Standard : Simple, Permanent, Temporaire

## 📱 Interface Responsive

Le système est entièrement responsive et s'adapte à tous les écrans :
- **Desktop** : Interface complète avec sidebar
- **Tablet** : Adaptation des colonnes
- **Mobile** : Navigation optimisée

## 🔧 Développement

### Structure du Projet
```
apps/app/
├── src/
│   ├── app/                 # Pages Next.js
│   │   ├── api/            # API Routes
│   │   └── [lang]/         # Pages multilingues
│   ├── components/         # Composants React
│   │   └── akadja/        # Composants spécifiques
│   └── lib/               # Utilitaires
├── prisma/                # Schéma et migrations
└── public/               # Assets statiques
```

### Commandes Utiles
```bash
# Développement
npm run dev

# Build production
npm run build

# Migrations Prisma
npx prisma migrate dev

# Seed de la base
npm run seed

# Génération du client Prisma
npx prisma generate
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🆘 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement

---

**Système de Gestion des Akadja** - Préservation et modernisation des techniques de pêche traditionnelles 🐟
# acadja-loc
