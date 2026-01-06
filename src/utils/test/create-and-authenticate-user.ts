import { prisma } from "@/lib/prisma.js";
import type { FastifyInstance } from "fastify";
import request from "supertest";
import { hash } from "bcryptjs";

export async function createAndAuthenticateUser(
  app: FastifyInstance,
  isAdmin = false
) {
  const email = "johndoe@example.com";
  const password = "123456";
  const password_hash = await hash(password, 6);

  await prisma.user.upsert({
    where: { email },
    create: {
      name: "John Doe",
      email,
      password_hash,
      role: isAdmin ? "ADMIN" : "MEMBER",
    },
    update: {
      password_hash,
      ...(isAdmin ? { role: "ADMIN" } : {}),
    },
  });

  const authResponse = await request(app.server).post("/sessions").send({
    email,
    password,
  });

  const { token } = authResponse.body;

  return { token };
}
