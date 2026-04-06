import type { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeFetchNearbyGymsUseCase } from "@/services/factories/make-fetch-nearby-gyms-use-case.js";

export async function nearbyGyms(request: FastifyRequest, reply: FastifyReply) {
  const nearbyGymsQuerySchema = z.object({
    latitude: z.coerce.number(),
    longitude: z.coerce.number(),
    page: z.coerce.number().int().positive().default(1),
  });

  const { latitude, longitude, page } = nearbyGymsQuerySchema.parse(
    request.query,
  );

  const fetchNearbyGymsUseCase = makeFetchNearbyGymsUseCase();

  const { gyms } = await fetchNearbyGymsUseCase.execute({
    userLatitude: latitude,
    userLongitude: longitude,
    page,
  });

  return reply.status(200).send({ gyms });
}
