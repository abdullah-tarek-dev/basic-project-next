import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  adapter: {
    type: "postgresql",
    url: process.env.DATABASE_URL,
  },
});
declare global {
  // Prevent multiple instances of Prisma Client in development
  var prisma: PrismaClient | undefined;
}

if (process.env.NODE_ENV === "production") {
  global.prisma = new PrismaClient({
    adapter: {
      type: "postgresql",
      url: process.env.DATABASE_URL,
    },
  });
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({
      adapter: {
        type: "postgresql",
        url: process.env.DATABASE_URL,
      },
    });
  }
}

