import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import type { FastifyInstance } from "fastify";
import { checkInUser } from "./create-check-in.controller.js";
import { validateCheckIn } from "./validade-check-in.controller.js";
import { historyCheckIn } from "./history-check-in.controller.js";
import { metricsCheckIn } from "./metrics-check-in.controller.js";
import { verifyUserRole } from "@/http/middlewares/verify-user-role.js";
import {
  createCheckInParamsSchema,
  createCheckInBodySchema,
  validateCheckInParamsSchema,
  checkInHistoryQuerySchema,
  checkInsListResponseSchema,
  metricsResponseSchema,
} from "./schemas.js";
import { zodToJsonSchema } from "zod-to-json-schema";

export async function checkInsRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT); // Rotas protegidas - somente usuários autenticados

  app.get("/check-ins/history", {
    schema: {
      summary: "Histórico de check-ins do usuário",
      description:
        "Lista todos os check-ins realizados pelo usuário autenticado (paginado)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      querystring: zodToJsonSchema(checkInHistoryQuerySchema as any),
      response: {
        200: zodToJsonSchema(checkInsListResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: historyCheckIn,
  });

  app.get("/check-ins/metrics", {
    schema: {
      summary: "Métricas de check-ins do usuário",
      description:
        "Retorna o total de check-ins realizados pelo usuário autenticado",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      response: {
        200: zodToJsonSchema(metricsResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: metricsCheckIn,
  });

  app.post("/gyms/:gymId/check-ins", {
    schema: {
      summary: "Realizar check-in em academia",
      description:
        "Registra check-in do usuário em uma academia (valida distância máxima de 100m)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      params: zodToJsonSchema(createCheckInParamsSchema as any),
      body: zodToJsonSchema(createCheckInBodySchema as any),
      response: {
        201: {
          description: "Check-in realizado com sucesso",
          type: "null",
        },
      },
    },
    handler: checkInUser,
  });

  app.patch("/check-ins/:checkInId/validate", {
    onRequest: verifyUserRole("ADMIN"),
    schema: {
      summary: "Validar check-in (Admin)",
      description:
        "Valida um check-in específico (requer role ADMIN, até 20 minutos após criação)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      params: zodToJsonSchema(validateCheckInParamsSchema as any),
      response: {
        200: {
          description: "Check-in validado com sucesso",
          type: "null",
        },
      },
    },
    handler: validateCheckIn,
  });
}
