import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis

export function getDatabaseUrl() {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
}

export function getPrismaClient() {
  const databaseUrl = getDatabaseUrl()
  if (!databaseUrl) {
    return null
  }

  if (!globalForPrisma.__travelPrisma) {
    globalForPrisma.__travelPrisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl },
      },
    })
  }

  return globalForPrisma.__travelPrisma
}
