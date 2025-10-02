import { config } from "dotenv"
config()
import { PrismaClient, LakeZone, AkadjaType, AkadjaStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'
import ora from 'ora'
import { env } from "@/lib/env"
// import { logger, startTask } from "@akadja/lib"

const spinner = ora()
const prisma = new PrismaClient()

async function main() {
  try {
    //* Admin
    const adminExists = await prisma.user.findFirst({
      where: {
        email: env.AUTH_ADMIN_EMAIL,
      },
    })
    if (!adminExists) {
      console.log("Creating admin...")
      await prisma.user.create({
        data: {
          email: env.AUTH_ADMIN_EMAIL as string,
          password: await bcrypt.hash(env.AUTH_ADMIN_PASSWORD ?? "", 12),
          role: "ADMIN",
          emailVerified: new Date(),
          hasPassword: true,
          name: "Admin",
          firstName: "Administrateur",
          lastName: "Système",
        },
      })
      console.log("Admin created")
    } else {
      console.log("Admin already exists")
    }

    //* Utilisateur de test
    const testUserExists = await prisma.user.findFirst({
      where: {
        email: "test@user.com",
      },
    })
    if (!testUserExists) {
      console.log("Creating test user...")
      await prisma.user.create({
        data: {
          email: "test@user.com",
          password: await bcrypt.hash("password123", 12),
          role: "USER",
          emailVerified: new Date(),
          hasPassword: true,
          name: "Utilisateur Test",
          firstName: "Jean",
          lastName: "Dupont",
          phoneNumber: "+225 07 12 34 56 78",
        },
      })
      console.log("Test user created")
    } else {
      console.log("Test user already exists")
    }

    // Get admin user for akadja creation
    const adminUser = await prisma.user.findFirst({
      where: { role: "ADMIN" }
    })

    if (adminUser) {
      //* Akadja d'exemple
      const akadjaCount = await prisma.akadja.count()
      if (akadjaCount === 0) {
        console.log("Creating sample akadja...")
        
        const sampleAkadja = [
          {
            name: "Akadja Nord-1",
            description: "Premier bloc de pièges dans la zone nord du lac",
            latitude: 6.3850,
            longitude: 2.3950,
            zone: LakeZone.NORD,
            locationDetails: "Près du village de pêcheurs",
            type: AkadjaType.PERMANENT,
            status: AkadjaStatus.ACTIF,
            size: 15.5,
            depth: 3.2,
            capacity: 50,
            ownerName: "Kofi Mensah",
            ownerContact: "+229 97 12 34 56",
            installationDate: new Date("2024-01-15"),
            lastMaintenance: new Date("2024-08-15"),
            nextMaintenance: new Date("2024-12-15"),
            notes: "Très productif, maintenance régulière nécessaire",
            images: [],
            createdById: adminUser.id,
          },
          {
            name: "Akadja Sud-2",
            description: "Bloc complexe avec plusieurs chambres de capture",
            latitude: 6.3650,
            longitude: 2.4050,
            zone: LakeZone.SUD,
            locationDetails: "Zone profonde du lac",
            type: AkadjaType.COMPLEXE,
            status: AkadjaStatus.NOUVEAU,
            size: 25.0,
            depth: 4.5,
            capacity: 80,
            ownerName: "Adjoa Koffi",
            ownerContact: "+229 96 87 65 43",
            installationDate: new Date("2024-09-01"),
            notes: "Installation récente, en phase de test",
            images: [],
            createdById: adminUser.id,
          },
          {
            name: "Akadja Est-3",
            description: "Installation temporaire pour la saison",
            latitude: 6.3750,
            longitude: 2.4150,
            zone: LakeZone.EST,
            locationDetails: "Zone peu profonde",
            type: AkadjaType.TEMPORAIRE,
            status: AkadjaStatus.ACTIF,
            size: 10.0,
            depth: 2.0,
            capacity: 30,
            ownerName: "Kwame Asante",
            ownerContact: "+229 94 56 78 90",
            installationDate: new Date("2024-06-01"),
            lastMaintenance: new Date("2024-09-01"),
            notes: "Installation saisonnière, sera retirée en décembre",
            images: [],
            createdById: adminUser.id,
          },
          {
            name: "Akadja Ouest-4",
            description: "Ancien akadja nécessitant une rénovation",
            latitude: 6.3700,
            longitude: 2.3850,
            zone: LakeZone.OUEST,
            locationDetails: "Zone occidentale du lac",
            type: AkadjaType.SIMPLE,
            status: AkadjaStatus.ANCIEN,
            size: 12.0,
            depth: 2.8,
            capacity: 35,
            ownerName: "Ama Serwaa",
            ownerContact: "+229 93 45 67 89",
            installationDate: new Date("2022-03-15"),
            lastMaintenance: new Date("2023-12-10"),
            nextMaintenance: new Date("2024-11-01"),
            notes: "Nécessite une rénovation complète",
            images: [],
            createdById: adminUser.id,
          },
          {
            name: "Akadja Centre-5",
            description: "En maintenance pour réparations",
            latitude: 6.3750,
            longitude: 2.3950,
            zone: LakeZone.CENTRE,
            locationDetails: "Zone centrale du lac",
            type: AkadjaType.PERMANENT,
            status: AkadjaStatus.MAINTENANCE,
            size: 18.0,
            depth: 3.8,
            capacity: 60,
            ownerName: "Yaw Boateng",
            ownerContact: "+229 92 34 56 78",
            installationDate: new Date("2023-05-20"),
            lastMaintenance: new Date("2024-09-20"),
            notes: "Réparation des filets en cours",
            images: [],
            createdById: adminUser.id,
          },
          {
            name: "Akadja Littoral-6",
            description: "Proche de la côte, facile d'accès",
            latitude: 6.3600,
            longitude: 2.3900,
            zone: LakeZone.LITTORAL,
            locationDetails: "Zone littorale accessible",
            type: AkadjaType.SIMPLE,
            status: AkadjaStatus.ACTIF,
            size: 8.5,
            depth: 1.5,
            capacity: 25,
            ownerName: "Efua Darko",
            ownerContact: "+229 91 23 45 67",
            installationDate: new Date("2024-04-10"),
            lastMaintenance: new Date("2024-08-10"),
            nextMaintenance: new Date("2024-12-10"),
            notes: "Bon rendement, facile à entretenir",
            images: [],
            createdById: adminUser.id,
          }
        ]

        for (const akadja of sampleAkadja) {
          await prisma.akadja.create({ data: akadja })
        }
        
        console.log(`Created ${sampleAkadja.length} sample akadja`)
      } else {
        console.log("Sample akadja already exist")
      }
    }
  } catch (e) {
    console.error(e)
    process.exit(1)
  } finally {
    spinner.stop()
    await prisma.$disconnect()
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
