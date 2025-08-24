import { PrismaClient } from '@prisma/client'
import 'server-only'
import prismaRandom from 'prisma-extension-random'

const getPrismaClient = () => {
  return new PrismaClient().$extends(prismaRandom())
}
export type ExtendedPrismaClient = ReturnType<typeof getPrismaClient>

declare global {
  // eslint-disable-next-line no-var, no-unused-vars
  var cachedPrisma: ExtendedPrismaClient
}

let prisma: ExtendedPrismaClient
if (process.env.NODE_ENV === 'production') {
  prisma = getPrismaClient()
} else {
  if (!global.cachedPrisma) {
    global.cachedPrisma = getPrismaClient()
  }
  prisma = global.cachedPrisma
}

export const db = prisma
