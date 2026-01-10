import type { FastifyInstance } from "fastify";
import { createGym } from "./create-gym.controller.js";
import { searchGyms } from "./search-gyms.controller.js";
import { nearbyGyms } from "./nearby-gyms.controller.js";
import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import { verifyUserRole } from "@/http/middlewares/verify-user-role.js";
import {
  createGymBodySchema,
  createGymResponseSchema,
  searchGymsQuerySchema,
  nearbyGymsQuerySchema,
  gymsListResponseSchema,
} from "./schemas.js";
import { zodToJsonSchema } from "zod-to-json-schema";

export async function gymsRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT); // Rotas protegidas - somente usuários autenticados

  app.get("/gyms/search", {
    schema: {
      summary: "Buscar academias por nome",
      description: "Busca academias filtrando por nome (paginado)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      querystring: zodToJsonSchema(searchGymsQuerySchema as any),
      response: {
        200: zodToJsonSchema(gymsListResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: searchGyms,
  });

  app.get("/gyms/nearby", {
    schema: {
      summary: "Buscar academias próximas",
      description:
        "Busca academias próximas à localização informada (até 10km)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      querystring: zodToJsonSchema(nearbyGymsQuerySchema as any),
      response: {
        200: zodToJsonSchema(gymsListResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: nearbyGyms,
  });

  app.post("/gyms", {
    onRequest: verifyUserRole("ADMIN"),
    schema: {
      summary: "Criar nova academia (Admin)",
      description: "Cria uma nova academia no sistema (requer role ADMIN)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      body: zodToJsonSchema(createGymBodySchema as any),
      response: {
        201: zodToJsonSchema(createGymResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: createGym,
  });
}
