import type { FastifyRequest, FastifyReply } from "fastify";
import { makeGetUserMetricsUseCase } from "@/services/factories/make-get-user-metrics-use-case.js";

export async function metricsCheckIn(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const getUserMetricsUseCase = makeGetUserMetricsUseCase();

  const { checkInsCount } = await getUserMetricsUseCase.execute({
    userId: request.user.sub,
  });

  return reply.status(200).send({
    checkInsCount,
  });
}
