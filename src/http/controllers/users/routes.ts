import type { FastifyInstance } from "fastify";
import { register } from "./register.controller.js";
import { authenticate } from "./authenticate.controller.js";
import { profile } from "./profile.controller.js";
import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import { refresh } from "./refresh.controller.js";
import {
  registerBodySchema,
  authenticateBodySchema,
  authenticateResponseSchema,
  profileResponseSchema,
  errorResponseSchema,
} from "./schemas.js";
import { zodToJsonSchema } from "zod-to-json-schema";

export async function usersRoutes(app: FastifyInstance) {
  app.post("/users", {
    schema: {
      summary: "Registrar novo usuário",
      description: "Cria uma nova conta de usuário no sistema",
      tags: ["users"],
      body: zodToJsonSchema(registerBodySchema as any),
      response: {
        201: {
          description: "Usuário criado com sucesso",
          type: "null",
        },
        409: zodToJsonSchema(errorResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: register,
  });

  app.post("/sessions", {
    schema: {
      summary: "Autenticar usuário",
      description: "Realiza login e retorna token JWT de acesso",
      tags: ["auth"],
      body: zodToJsonSchema(authenticateBodySchema as any),
      response: {
        200: zodToJsonSchema(authenticateResponseSchema as any, {
          $refStrategy: "none",
        }),
        400: zodToJsonSchema(errorResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: authenticate,
  });

  app.patch("/token/refresh", {
    schema: {
      summary: "Renovar token de acesso",
      description: "Gera novo token JWT usando refresh token do cookie",
      tags: ["auth"],
      response: {
        200: zodToJsonSchema(authenticateResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: refresh,
  });

  // Rota protegida que retorna o perfil do usuário autenticado
  app.get("/me", {
    onRequest: [verifyJWT],
    schema: {
      summary: "Obter perfil do usuário autenticado",
      description: "Retorna informações do perfil do usuário logado",
      tags: ["users"],
      security: [{ bearerAuth: [] }],
      response: {
        200: zodToJsonSchema(profileResponseSchema as any, {
          $refStrategy: "none",
        }),
        401: zodToJsonSchema(errorResponseSchema as any, {
          $refStrategy: "none",
        }),
      },
    },
    handler: profile,
  });
}
