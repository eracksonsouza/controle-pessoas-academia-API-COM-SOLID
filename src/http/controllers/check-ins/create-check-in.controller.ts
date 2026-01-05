import type { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { makeCheckInUseCase } from "@/services/factories/make-check-in-use-case.js";

export async function checkInUser(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const createCheckInParamsSchema = z.object({
    gymId: z.string().uuid(),
  });

  const createCheckInBodySchema = z.object({
    userLatitude: z.coerce.number().refine((value) => {
      return value >= -90 && value <= 90;
    }, { message: "Latitude must be between -90 and 90." }),
    userLongitude: z.coerce.number().refine((value) => {
      return value >= -180 && value <= 180;
    }, { message: "Longitude must be between -180 and 180." }),
  })

  const { gymId } = createCheckInParamsSchema.parse(request.params);

  const checkInUseCase = makeCheckInUseCase();

  const { userLatitude, userLongitude } = createCheckInBodySchema.parse(request.body);

  await checkInUseCase.execute({
    gymId,
    userId: request.user.sub,
    userLatitude,
    userLongitude,
  });

  return reply.status(201).send();
}
