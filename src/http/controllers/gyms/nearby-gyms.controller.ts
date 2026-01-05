import type { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeFetchNearbyGymsUseCase } from "@/services/factories/make-fetch-nearby-gyms-use-case.js";

export async function nearbyGyms(request: FastifyRequest, reply: FastifyReply) {
    //validar e extrair os dados da query params da requisição com o zod

  const nearbyGymsQuerySchema = z.object({
    latitude: z.coerce.number(),
    longitude: z.coerce.number(),
    page: z.coerce.number().int().positive().default(1),
  });

  // extrair os dados validados da query params como latitude, longitude e page
  const { latitude, longitude, page } = nearbyGymsQuerySchema.parse(
    request.query
  );

  //logo depois eu vou criar a instância do caso de uso FetchNearbyGymsUseCase PRA FAZER A BUSCA DOS GYMS PRÓXIMOS
  const fetchNearbyGymsUseCase = makeFetchNearbyGymsUseCase();

  //com a instância criada, eu chamo o método execute e passo a latitude, longitude e page como parâmetros de busca dos gyms próximos 
  const { gyms } = await fetchNearbyGymsUseCase.execute({
    userLatitude: latitude,
    userLongitude: longitude,
    page,
  });

  //depois fazer a busca, retornamos os gyms encontrados
  return reply.status(200).send({ gyms });
}
