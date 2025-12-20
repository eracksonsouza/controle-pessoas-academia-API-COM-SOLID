import type { Gym } from "generated/prisma/browser.js";
import type { GymsRepository } from "../gyms-repository.js";
import { Prisma } from "generated/prisma/client.js";
import { randomUUID } from "crypto";
import { getDistanceBetweenCoordinates } from "@/utils/get-distance-between-coordinates.js"; // adicionado: cálculo de distância

export class InMemoryGymsRepository implements GymsRepository {
  public items: Gym[] = [];

  async findById(id: string) {
    const gym = this.items.find((item) => item.id === id);
    if (!gym) {
      return null;
    }

    return gym;
  }

  async findManyNearby({
    latitude,
    longitude,
    page,
  }: {
    latitude: number;
    longitude: number;
    page: number;
  }) {
    const MAX_DISTANCE_IN_KILOMETERS = 10; // adicionado: define o raio de proximidade (ajuste fácil)

    return this.items
      .filter((gym) => {
        const distance = getDistanceBetweenCoordinates(
          { latitude, longitude },
          {
            latitude: gym.latitude.toNumber(),
            longitude: gym.longitude.toNumber(),
          }
        ); // adicionado: filtra academias dentro do raio

        return distance <= MAX_DISTANCE_IN_KILOMETERS;
      })
      .slice((page - 1) * 20, page * 20); // adicionado: paginação padrão (20 por página)
  }

  async searchMany(query: string, page: number) {
    const filteredGyms = this.items.filter((gym) =>
      gym.title.toLowerCase().includes(query.toLowerCase())
    );

    return filteredGyms.slice((page - 1) * 20, page * 20);
  }

  async create(data: Prisma.GymCreateInput) {
    const gym = {
      id: data.id ?? randomUUID(),
      title: data.title,
      description: data.description ?? null,
      phone: data.phone ?? null,
      latitude: new Prisma.Decimal(data.latitude.toString()),
      longitude: new Prisma.Decimal(data.longitude.toString()),
      created_at: new Date(),
    };

    this.items.push(gym);

    return gym;
  }
}
