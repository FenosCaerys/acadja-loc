import { DefaultSession, DefaultUser } from "next-auth"
import { JWT, DefaultJWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role?: string
      firstName?: string
      lastName?: string
      phoneNumber?: string
      npi?: string
      nationality?: string
      profession?: string
      ifu?: string
      profileCompletionStep?: number
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    role: string
    firstName?: string | null
    lastName?: string | null
    phoneNumber?: string | null
    npi?: string | null
    nationality?: string | null
    profession?: string | null
    ifu?: string | null
    profileCompletionStep?: number
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    role?: string
    firstName?: string
    lastName?: string
    phoneNumber?: string
    npi?: string
    nationality?: string
    profession?: string
    ifu?: string
    profileCompletionStep?: number
  }
}
