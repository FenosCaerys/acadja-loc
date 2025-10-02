const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function seedAkadja() {
  try {
    console.log('🌱 Seeding akadja data...')

    // Vérifier s'il y a déjà des akadja
    const existingCount = await prisma.akadja.count()
    if (existingCount > 0) {
      console.log(`✅ Database already has ${existingCount} akadja. Skipping seed.`)
      return
    }

    // Données de test pour les akadja
    const akadjaData = [
      {
        name: "Akadja Nord-1",
        description: "Premier akadja de la zone nord, installation récente",
        latitude: 6.3728,
        longitude: 2.4265,
        zone: "NORD",
        locationDetails: "Près du village de pêcheurs",
        type: "PERMANENT",
        status: "ACTIF",
        size: 15.5,
        depth: 3.2,
        capacity: 200,
        ownerName: "Koffi Mensah",
        ownerContact: "+229 97 12 34 56",
        installationDate: new Date('2024-01-15'),
        lastMaintenance: new Date('2024-08-10'),
        nextMaintenance: new Date('2024-12-15'),
        isActive: true,
        isPublic: true,
        notes: "Très productif, bon état général"
      },
      {
        name: "Akadja Sud-2",
        description: "Akadja traditionnel dans la zone sud",
        latitude: 6.3528,
        longitude: 2.4165,
        zone: "SUD",
        locationDetails: "Zone de reproduction principale",
        type: "COMPLEXE",
        status: "ACTIF",
        size: 22.0,
        depth: 4.1,
        capacity: 350,
        ownerName: "Adjoa Tevi",
        ownerContact: "+229 96 87 65 43",
        installationDate: new Date('2023-11-20'),
        lastMaintenance: new Date('2024-07-25'),
        nextMaintenance: new Date('2024-11-20'),
        isActive: true,
        isPublic: true,
        notes: "Nécessite surveillance accrue"
      },
      {
        name: "Akadja Est-3",
        description: "Nouveau akadja expérimental",
        latitude: 6.3628,
        longitude: 2.4365,
        zone: "EST",
        locationDetails: "Zone d'expérimentation",
        type: "SIMPLE",
        status: "NOUVEAU",
        size: 10.0,
        depth: 2.5,
        capacity: 150,
        ownerName: "Yao Kokou",
        ownerContact: "+229 95 23 45 67",
        installationDate: new Date('2024-09-01'),
        isActive: true,
        isPublic: true,
        notes: "Phase de test, résultats prometteurs"
      },
      {
        name: "Akadja Ouest-4",
        description: "Akadja en maintenance",
        latitude: 6.3428,
        longitude: 2.4065,
        zone: "OUEST",
        locationDetails: "Près de la rive ouest",
        type: "PERMANENT",
        status: "MAINTENANCE",
        size: 18.5,
        depth: 3.8,
        capacity: 280,
        ownerName: "Ama Gbedji",
        ownerContact: "+229 94 11 22 33",
        installationDate: new Date('2023-06-10'),
        lastMaintenance: new Date('2024-05-15'),
        nextMaintenance: new Date('2024-10-15'),
        isActive: true,
        isPublic: true,
        notes: "Réparation des filets en cours"
      },
      {
        name: "Akadja Centre-5",
        description: "Akadja central stratégique",
        latitude: 6.3578,
        longitude: 2.4215,
        zone: "CENTRE",
        locationDetails: "Centre du lac, position stratégique",
        type: "COMPLEXE",
        status: "ACTIF",
        size: 25.0,
        depth: 4.5,
        capacity: 400,
        ownerName: "Kossi Agbeko",
        ownerContact: "+229 93 44 55 66",
        installationDate: new Date('2023-03-12'),
        lastMaintenance: new Date('2024-06-20'),
        nextMaintenance: new Date('2024-12-20'),
        isActive: true,
        isPublic: true,
        notes: "Excellent rendement, référence pour les autres"
      },
      {
        name: "Akadja Littoral-6",
        description: "Akadja temporaire saisonnier",
        latitude: 6.3678,
        longitude: 2.4315,
        zone: "LITTORAL",
        locationDetails: "Zone littorale, accès facile",
        type: "TEMPORAIRE",
        status: "ANCIEN",
        size: 12.0,
        depth: 2.8,
        capacity: 180,
        ownerName: "Edem Kpogo",
        ownerContact: "+229 92 77 88 99",
        installationDate: new Date('2022-12-05'),
        lastMaintenance: new Date('2024-04-10'),
        nextMaintenance: new Date('2024-11-05'),
        isActive: true,
        isPublic: true,
        notes: "Installation ancienne mais fonctionnelle"
      },
      {
        name: "Akadja Nord-7",
        description: "Deuxième akadja de la zone nord",
        latitude: 6.3778,
        longitude: 2.4285,
        zone: "NORD",
        locationDetails: "Extension de la zone nord",
        type: "SIMPLE",
        status: "ACTIF",
        size: 14.0,
        depth: 3.0,
        capacity: 220,
        ownerName: "Akosua Dovi",
        ownerContact: "+229 91 33 44 55",
        installationDate: new Date('2024-02-28'),
        lastMaintenance: new Date('2024-08-28'),
        nextMaintenance: new Date('2025-01-28'),
        isActive: true,
        isPublic: true,
        notes: "Complément parfait à l'Akadja Nord-1"
      },
      {
        name: "Akadja Sud-8",
        description: "Akadja inactif temporairement",
        latitude: 6.3478,
        longitude: 2.4135,
        zone: "SUD",
        locationDetails: "Zone sud secondaire",
        type: "PERMANENT",
        status: "INACTIF",
        size: 16.5,
        depth: 3.5,
        capacity: 250,
        ownerName: "Kwame Asante",
        ownerContact: "+229 90 66 77 88",
        installationDate: new Date('2023-09-15'),
        lastMaintenance: new Date('2024-03-15'),
        isActive: true,
        isPublic: false,
        notes: "Temporairement inactif pour rénovation majeure"
      }
    ]

    // Créer les akadja
    const createdAkadja = await prisma.akadja.createMany({
      data: akadjaData
    })

    console.log(`✅ Created ${createdAkadja.count} akadja successfully!`)

    // Afficher un résumé
    const stats = await prisma.akadja.groupBy({
      by: ['status'],
      _count: {
        id: true
      }
    })

    console.log('📊 Akadja by status:')
    stats.forEach(stat => {
      console.log(`   ${stat.status}: ${stat._count.id}`)
    })

  } catch (error) {
    console.error('❌ Error seeding akadja:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Exécuter le seed
seedAkadja()
  .then(() => {
    console.log('🎉 Seeding completed!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('💥 Seeding failed:', error)
    process.exit(1)
  })
