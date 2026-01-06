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

describe("Check-ins endpoints (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    await app.ready();

    const user = await createAndAuthenticateUser(app);
    token = user.token;
  });

  beforeEach(async () => {
    // Deletar apenas check-ins das academias de teste
    await prisma.checkIn.deleteMany({
      where: {
        gym: {
          title: { in: ["Java Gym"] },
        },
      },
    });

    // Agora pode deletar as academias de teste sem erro de foreign key
    await prisma.gym.deleteMany({
      where: {
        title: { in: ["Java Gym"] },
      },
    });
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  test("should be able to make a check-in a gym", async () => {
    const { token } = await createAndAuthenticateUser(app, true);

    // Buscar o usuário criado e limpar seus check-ins
    const user = await prisma.user.findUnique({
      where: { email: "johndoe@example.com" },
    });

    if (user) {
      await prisma.checkIn.deleteMany({
        where: { user_id: user.id },
      });
    }

    const gymResponse = await request(app.server)
      .post("/gyms")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Java Gym",
        description: "A gym for java enthusiasts",
        phone: "123-456-7890",
        latitude: -27.2092052,
        longitude: -49.6401091,
      });

    const gymId = gymResponse.body.gym.id;

    const response = await request(app.server)
      .post(`/gyms/${gymId}/check-ins`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        userLatitude: -27.2092052,
        userLongitude: -49.6401091,
      });

    expect(response.statusCode).toEqual(201);
  });
});
