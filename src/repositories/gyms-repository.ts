import type { Gym, Prisma } from "generated/prisma/browser.js";

export interface FindManyNearbyParams {
  latitude: number;
  longitude: number;
  page: number;
}

export interface GymsRepository {
  findById(id: string): Promise<Gym | null>;
  create(data: Prisma.GymCreateInput): Promise<Gym>;
  findManyNearby(params: FindManyNearbyParams): Promise<Gym[]>;
  searchMany(query: string, page: number): Promise<Gym[]>;
}