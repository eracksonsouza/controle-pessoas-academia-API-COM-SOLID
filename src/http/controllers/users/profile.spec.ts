import request from "supertest";
import { app } from "../../../app.js";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { prisma } from "@/lib/prisma.js";
import { randomUUID } from "crypto";

describe("Profile (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  test("should be able to get the profile of the authenticated user", async () => {
    // const email = `${randomUUID()}@example.com`;

    await request(app.server).post("/users").send({
      name: "John Doe",
      email: "johndoe@example.com",
      password: "123456",
    });

    const authResponse = await request(app.server).post("/sessions").send({
      email: "johndoe@example.com",
      password: "123456",
    });

    const { token } = authResponse.body;

    const profileResponse = await request(app.server)
      .get("/me")
      .set({
        Authorization: `Bearer ${token}`,
      });

    expect(profileResponse.statusCode).toEqual(200);
    expect(profileResponse.body).toEqual(
      expect.objectContaining({
        email: "johndoe@example.com",
      })
    );
    expect(profileResponse.body).not.toHaveProperty("password_hash");
  });
});
