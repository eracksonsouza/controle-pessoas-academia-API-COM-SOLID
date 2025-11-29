import fastify from "fastify";
import { PrismaClient } from "../generated/prisma/client.js";

export const app = fastify();

// @ts-expect-error - Prisma 7 typing issue
const prisma = new PrismaClient();

prisma.user.create({
  data: {
    name: "Erackson",
    email: "erackson@exampl.ecom",
  },
});
