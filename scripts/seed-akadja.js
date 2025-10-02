const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function seedAkadja() {
  try {
    console.log('🌱 Seeding akadja data...')

    // Créer un utilisateur admin de test s'il n'existe pas
    let adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    })

    if (!adminUser) {
      adminUser = await prisma.user.create({
        data: {
          name: 'Admin Test',
          email: 'admin@akadja.test',
          username: 'admin',
          role: 'ADMIN',
          hasPassword: true,
          password: 'hashed_password_here' // En production, utiliser un hash bcrypt
        }
      })
      console.log('👤 Admin user created:', adminUser.email)
    }

    // Données de test pour les akadja
    const testAkadja = [
      {
        name: 'Akadja Nord-Est',
        description: 'Grand akadja situé au nord-est du lac Nokoué',
        latitude: 6.4123,
        longitude: 2.4234,
        locationDetails: 'Près du village de Ganvié',
        status: 'NOUVEAU',
        size: 150.5,
        depth: 2.8,
        capacity: 500,
        ownerName: 'Koffi Mensah',
        ownerContact: '+229 97 12 34 56',
        installationDate: new Date('2024-01-15'),
        notes: 'Akadja récemment installé avec de bons résultats',
        images: [],
        isPublic: true,
        createdById: adminUser.id
      },
      {
        name: 'Akadja Sud-Ouest',
        description: 'Petit akadja traditionnel',
        latitude: 6.3987,
        longitude: 2.4156,
        locationDetails: 'Zone de pêche traditionnelle',
        status: 'ANCIEN',
        size: 75.2,
        depth: 1.5,
        capacity: 200,
        ownerName: 'Adjoa Tognon',
        ownerContact: '+229 96 87 65 43',
        installationDate: new Date('2023-06-10'),
        lastMaintenance: new Date('2024-08-20'),
        nextMaintenance: new Date('2025-02-20'),
        notes: 'Akadja bien entretenu, production stable',
        images: [],
        isPublic: true,
        createdById: adminUser.id
      },
      {
        name: 'Akadja Central',
        description: 'Akadja de taille moyenne au centre du lac',
        latitude: 6.4056,
        longitude: 2.4195,
        locationDetails: 'Zone centrale du lac Nokoué',
        status: 'ACTIF',
        size: 112.8,
        depth: 2.2,
        capacity: 350,
        ownerName: 'Séraphin Dossou',
        ownerContact: '+229 95 23 45 67',
        installationDate: new Date('2023-11-22'),
        lastMaintenance: new Date('2024-09-15'),
        notes: 'Akadja très productif, zone poissonneuse',
        images: [],
        isPublic: true,
        createdById: adminUser.id
      },
      {
        name: 'Akadja Expérimental',
        description: 'Akadja de test avec nouvelles techniques',
        latitude: 6.4089,
        longitude: 2.4278,
        locationDetails: 'Zone d\'expérimentation',
        status: 'MAINTENANCE',
        size: 95.3,
        depth: 2.0,
        capacity: 280,
        ownerName: 'Coopérative des Pêcheurs',
        ownerContact: '+229 94 11 22 33',
        installationDate: new Date('2024-03-08'),
        notes: 'Akadja expérimental avec nouvelles méthodes de construction',
        images: [],
        isPublic: false, // Privé pour les tests
        createdById: adminUser.id
      }
    ]

    // Supprimer les anciens akadja de test
    await prisma.akadja.deleteMany({
      where: {
        name: {
          in: testAkadja.map(a => a.name)
        }
      }
    })

    // Créer les nouveaux akadja
    for (const akadjaData of testAkadja) {
      const akadja = await prisma.akadja.create({
        data: akadjaData
      })
      console.log(`✅ Created akadja: ${akadja.name}`)
    }

    console.log(`🎉 Successfully seeded ${testAkadja.length} akadja records!`)

  } catch (error) {
    console.error('❌ Error seeding akadja:', error)
  } finally {
    await prisma.$disconnect()
  }
}

seedAkadja()
