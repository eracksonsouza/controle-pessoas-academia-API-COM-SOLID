import request from "supertest";
import { app } from "../../../app.js";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from "vitest";
import { prisma } from "@/lib/prisma.js";

describe("Register (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  beforeEach(async () => {
    await prisma.user.deleteMany({
      where: { email: { in: ["john@example.com"] } },
    });
  });

  afterAll(async () => {
    await app.close();
  });

  test("should be able to register", async () => {
    const response = await request(app.server).post("/users").send({
      name: "John Doe",
      email: "john@example.com",
      password: "123456",
    });

    expect(response.statusCode).toEqual(201);
  });
});
