import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"
import { UpdateUserRequest } from "@/types/api"

const prisma = new PrismaClient()

// GET /api/users/[id] - Récupérer un utilisateur par ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        akadjaEntries: {
          orderBy: {
            createdAt: "desc",
          },
          take: 10, // Get last 10 akadja entries
        },
        adminLogs: {
          orderBy: {
            createdAt: "desc",
          },
          take: 10, // Get last 10 admin logs
        },
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: "Utilisateur non trouvé" },
        { status: 404 }
      )
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Erreur lors de la récupération de l'utilisateur:", error)
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    )
  }
}

// PUT /api/users/[id] - Mettre à jour un utilisateur
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json() as UpdateUserRequest

    const user = await prisma.user.update({
      where: { id },
      data: body,
    })

    return NextResponse.json(user)
  } catch (error) {
    console.error("Erreur lors de la mise à jour de l'utilisateur:", error)
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    )
  }
}
