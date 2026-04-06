import { expect, test, describe, beforeEach } from "vitest";
import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gyms-repository.js";
import { CreateGymUseCase } from "./create-gym.js";

let gymsRepository: InMemoryGymsRepository;
let sut: CreateGymUseCase;

describe("Create Gym Use Case", () => {
  beforeEach(() => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new CreateGymUseCase(gymsRepository);
  });

  test("should be able to create a gym", async () => {
    const { gym } = await sut.execute({
      title: "Javascript gym",
      description: null,
      phone: null,
      latitude: -27.2092052,
      longitude: -49.6401091,
    });

    expect(gym.id).toEqual(expect.any(String));
  });

  test("should be able to create a gym with description and phone", async () => {
    const { gym } = await sut.execute({
      title: "Javascript gym",
      description: "A gym for developers",
      phone: "11999999999",
      latitude: -27.2092052,
      longitude: -49.6401091,
    });

    expect(gym.description).toEqual("A gym for developers");
    expect(gym.phone).toEqual("11999999999");
  });
});
