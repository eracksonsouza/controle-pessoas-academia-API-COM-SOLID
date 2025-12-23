import type { Gym } from "generated/prisma/browser.js";
import type { GymCreateInput } from "generated/prisma/models.js";
import type {
  FindManyNearbyParams,
  GymsRepository,
} from "../gyms-repository.js";
import { prisma } from "@/lib/prisma.js";

export class PrismaGymsRepository implements GymsRepository {
  async findById(id: string) {
    const gymId = await prisma.gym.findUnique({
      where: { id },
    });
    return gymId;
  }

  async create(data: GymCreateInput) {
    const gym = await prisma.gym.create({
      data,
    });
    return gym;
  }

  async findManyNearby(params: FindManyNearbyParams) {
    const { latitude, longitude } = params;
    //selecionando  os gyms proximos usando a formula de haversine
    //que vai calcular a distancia entre dois pontos usando latitude e longitude
    // o metodo do prisma $queryRaw permite executar queries raw no banco de dados sql para fazer consultas mais complexas que nao sao possiveis com os metodos convencionais do prisma
    const gyms = await prisma.$queryRaw<Gym[]>`
        SELECT * FROM gyms
        WHERE (6371 * acos(
          cos(radians(${latitude})) *
          cos(radians(latitude)) *
          cos(radians(longitude) - radians(${longitude})) +
          sin(radians(${latitude})) *
          sin(radians(latitude))
        )) <= 10
      `;
    return gyms;
  }

  async searchMany(query: string, page: number) {
    const gyms = await prisma.gym.findMany({
      where: {
        title: {
          contains: query,
          //O mode insensive faz a busca ignorar maiusculas e minusculas
          mode: "insensitive",
        },
      },
      take: 20,
      skip: (page - 1) * 20,
    });
    return gyms;
  }
}
