import { NextRequest, NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

interface LoginRequest {
  email: string
  npi: string
}

interface AdminLoginRequest {
  email: string
  password: string
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as LoginRequest | AdminLoginRequest
    
    // Vérifier si c'est une connexion admin (avec mot de passe) ou propriétaire (avec NPI)
    if ('password' in body) {
      // Connexion admin
      return await handleAdminLogin(body as AdminLoginRequest)
    } else {
      // Connexion propriétaire avec NPI
      return await handleOwnerLogin(body as LoginRequest)
    }

  } catch (error) {
    console.error("Erreur lors de la connexion:", error)
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    )
  }
}

async function handleOwnerLogin(body: LoginRequest) {
  const { email, npi } = body

  // Validation des champs
  if (!email || !npi) {
    return NextResponse.json(
      { error: "Email et NPI requis" },
      { status: 400 }
    )
  }

  // Chercher le propriétaire par email et NPI
  const owner = await prisma.owner.findFirst({
    where: { 
      email,
      npi
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      phoneNumber: true,
      npi: true,
      nationality: true,
      profession: true,
      ifu: true
    }
  })

  // Vérifier si le propriétaire existe
  if (!owner) {
    return NextResponse.json(
      { error: "Email ou NPI incorrect" },
      { status: 401 }
    )
  }

  return NextResponse.json({
    success: true,
    user: {
      id: owner.id,
      firstName: owner.firstName,
      lastName: owner.lastName,
      email: owner.email,
      phoneNumber: owner.phoneNumber,
      npi: owner.npi,
      nationality: owner.nationality,
      profession: owner.profession,
      ifu: owner.ifu,
      role: "USER"
    },
    isAdmin: false
  })
}

async function handleAdminLogin(body: AdminLoginRequest) {
  const { email, password } = body

  // Validation des champs
  if (!email || !password) {
    return NextResponse.json(
      { error: "Email et mot de passe requis" },
      { status: 400 }
    )
  }

  // Chercher l'utilisateur admin par email
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      phoneNumber: true,
      npi: true,
      password: true,
      role: true,
      profileCompletionStep: true
    }
  })

  // Vérifier si l'utilisateur existe et est admin
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect" },
      { status: 401 }
    )
  }

  // Vérifier le mot de passe
  if (!user.password) {
    return NextResponse.json(
      { error: "Mot de passe non défini pour cet utilisateur" },
      { status: 401 }
    )
  }

  const bcrypt = await import("bcryptjs")
  const isValidPassword = await bcrypt.compare(password, user.password)
  if (!isValidPassword) {
    return NextResponse.json(
      { error: "Email ou mot de passe incorrect" },
      { status: 401 }
    )
  }

  // Retourner les données utilisateur (sans le mot de passe)
  const { password: _, ...userWithoutPassword } = user

  return NextResponse.json({
    success: true,
    user: userWithoutPassword,
    isAdmin: user.role === "ADMIN"
  })
}
