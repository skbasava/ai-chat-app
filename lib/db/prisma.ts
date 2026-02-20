// Mock Prisma client for development
// Replace with real Prisma client when database is ready

export const prisma = {
  chat: {
    findMany: async () => [],
    findUnique: async () => null,
    create: async (data: any) => data,
    update: async (data: any) => data,
    delete: async () => {},
  },
  message: {
    create: async (data: any) => data,
    findMany: async () => [],
  },
  user: {
    findUnique: async () => null,
    create: async (data: any) => data,
  },
}
