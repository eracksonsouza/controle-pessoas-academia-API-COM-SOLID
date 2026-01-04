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

describe("Gym search (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await app.ready();

    const user = await createAndAuthenticateUser(app);
    token = user.token;
  });

  beforeEach(async () => {
    await prisma.gym.deleteMany({
      where: {
        title: {
          in: ["JavaScript Gym", "TypeScript Gym", "Near Gym", "Far Gym"],
        },
      },
    });
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  test("should be able to search for gyms by title", async () => {
    const { token } = await createAndAuthenticateUser(app);

    await request(app.server)
      .post("/gyms")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "JavaScript Gym",
        description: "A gym for JavaScript enthusiasts",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      });

    await request(app.server)
      .post("/gyms")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "TypeScript Gym",
        description: "A gym for TypeScript enthusiasts",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      });

    const response = await request(app.server)
      .get("/gyms/search")
      .set("Authorization", `Bearer ${token}`)
      .query({
        query: "JavaScript",
      });

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          title: "JavaScript Gym",
        }),
      ])
    );
    expect(response.body.gyms).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          title: "TypeScript Gym",
        }),
      ])
    );
  });
});
