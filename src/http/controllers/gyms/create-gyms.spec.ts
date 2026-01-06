import request from "supertest";
import { app } from "@/app.js";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from "vitest";
import { prisma } from "@/lib/prisma.js";
import { createAndAuthenticateUser } from "@/utils/test/create-and-authenticate-user.js";

describe("Gyms endpoints (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await app.ready();

    const user = await createAndAuthenticateUser(app);
    token = user.token;
  });

  beforeEach(async () => {
    await prisma.gym.deleteMany({
      where: {
        title: { in: ["JavaScript Gym", "Near Gym", "Far Gym"] },
      },
    });
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  test("should be able to create a gym", async () => {
    const { token } = await createAndAuthenticateUser(app, true);
    const response = await request(app.server)
      .post("/gyms")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "JavaScript Gym",
        description: "A gym for JavaScript enthusiasts",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      });

    expect(response.statusCode).toEqual(201);
  });
});
