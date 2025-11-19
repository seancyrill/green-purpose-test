import { PrismaClient } from "./generated/prisma/client"
import path from "path"

const dbPath = path.resolve("./prisma/dev.db")

export const prisma = new PrismaClient({
  datasources: { db: { url: `file:${dbPath}` } },
})
