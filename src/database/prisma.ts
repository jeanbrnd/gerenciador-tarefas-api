import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.js";

const adapter = new PrismaPg({ })
const prisma = new PrismaClient({ adapter });

export default prisma;