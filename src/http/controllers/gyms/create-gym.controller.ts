import type { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeCreateGymUseCase } from "@/services/factories/make-create-gym-use-case.js";

export async function createGym(request: FastifyRequest, reply: FastifyReply) {
  const registerGymBodySchema = z.object({
    title: z.string(),
    description: z.string().nullable(),
    phone: z.string().nullable(),
    //validação de latitude e longitude pra ver se estão dentro dos limites válidos do planeta
    latitude: z.coerce.number().refine((value ) => {
      return Math.abs(value) <= 90;
    }),
    longitude: z.coerce.number().refine((value) => {
      return Math.abs(value) <= 180;
    }),
  });

  const { title, description, phone, latitude, longitude } =
    registerGymBodySchema.parse(request.body);

  const createGymUseCase = makeCreateGymUseCase();

  const { gym } = await createGymUseCase.execute({
    title,
    description,
    phone,
    latitude,
    longitude,
  });

  return reply.status(201).send({ gym });
}
