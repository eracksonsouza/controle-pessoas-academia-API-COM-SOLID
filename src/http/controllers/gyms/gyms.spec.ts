import request from "supertest";
import { app } from "../../app.js";
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { prisma } from "@/lib/prisma.js";

describe("Gyms endpoints (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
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
    await request(app.server)
      .post("/gyms")
      .send({
        title: "JavaScript Gym",
        description: "A gym for JavaScript enthusiasts",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      })
      .expect(201);
  });

  test("should be able to search for gyms by title", async () => {
    await request(app.server)
      .post("/gyms")
      .send({
        title: "JavaScript Gym",
        description: "A gym for JavaScript enthusiasts",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      })
      .expect(201);

    const response = await request(app.server).get("/gyms/search").query({
      query: "JavaScript",
    });

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ title: "JavaScript Gym" }),
      ])
    );
  });

  test ("should be able to search nearby gyms", async () => {
    await request(app.server)
      .post("/gyms")
      .send({
        title: "Near Gym",
        description: "A nearby gym",
        phone: "123-456-7890",
        latitude: -23.55052,
        longitude: -46.633308,
      })
      .expect(201);

    await request(app.server)
      .post("/gyms")
      .send({
        title: "Far Gym",
        description: "A far away gym",
        phone: "123-456-7890",
        latitude: -24.55052,
        longitude: -47.633308,
      })
      .expect(201);

    const response = await request(app.server).get("/gyms/nearby").query({
      latitude: -23.55052,
      longitude: -46.633308,
    });

    expect(response.statusCode).toEqual(200);
    expect(response.body.gyms).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ title: "Near Gym" }),
      ])
    );
    expect(response.body.gyms).toHaveLength(1);
  });
});
