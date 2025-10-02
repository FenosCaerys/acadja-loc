import NextAuth, { User } from "next-auth"
import { JWT } from "next-auth/jwt"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

const authOptions = {
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || typeof credentials.email !== 'string') {
          return null
        }

        try {
          // Admin login only (with email and password)
          if (!credentials.password || typeof credentials.password !== 'string') {
            return null
          }

          const user = await prisma.user.findUnique({
            where: { email: credentials.email },
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phoneNumber: true,
              password: true,
              role: true,
              nationality: true,
              profession: true,
              ifu: true,
              profileCompletionStep: true
            }
          })

          if (!user || user.role !== "ADMIN" || !user.password) {
            return null
          }

          const isValidPassword = await bcrypt.compare(credentials.password, user.password as string)
          if (!isValidPassword) {
            return null
          }

          return {
            id: user.id,
            email: user.email,
            name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
            firstName: user.firstName,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            nationality: user.nationality,
            profession: user.profession,
            ifu: user.ifu,
            role: user.role,
            profileCompletionStep: user.profileCompletionStep
          }
        } catch (error) {
          console.error("Auth error:", error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: "jwt" as const
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }): Promise<JWT> {
      if (user) {
        token.role = user.role || undefined
        token.firstName = user.firstName || undefined
        token.lastName = user.lastName || undefined
        token.phoneNumber = user.phoneNumber || undefined
        token.npi = user.npi || undefined
        token.nationality = user.nationality || undefined
        token.profession = user.profession || undefined
        token.ifu = user.ifu || undefined
        token.profileCompletionStep = user.profileCompletionStep || undefined
      }
      return token
    },
    async session({ session, token }: { session: any; token: JWT }) {
      if (token && session.user) {
        session.user.id = token.sub!
        session.user.role = token.role
        session.user.firstName = token.firstName
        session.user.lastName = token.lastName
        session.user.phoneNumber = token.phoneNumber
        session.user.npi = token.npi
        session.user.nationality = token.nationality
        session.user.profession = token.profession
        session.user.ifu = token.ifu
        session.user.profileCompletionStep = token.profileCompletionStep
      }
      return session
    }
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error"
  },
  secret: process.env.NEXTAUTH_SECRET,
}

export const { handlers, auth, signIn, signOut } = NextAuth(authOptions)
export { authOptions }
