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

describe("Nearby Gyms (e2e)", () => {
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

  test("should be able to list nearby gyms", async () => {
    const { token } = await createAndAuthenticateUser(app);

    await request(app.server)
      .post("/gyms")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "JavaScript Gym",
        description: "A gym for JavaScript enthusiasts",
        phone: "123-456-7890",
        latitude: -27.2092052,
        longitude: -49.6401091,
      });

    const response = await request(app.server)
      .get("/gyms/nearby")
      .set("Authorization", `Bearer ${token}`)
      .query({
        latitude: -27.2092052,
        longitude: -49.6401091,
      });

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          title: "JavaScript Gym",
        }),
      ])
    );
  });
});
