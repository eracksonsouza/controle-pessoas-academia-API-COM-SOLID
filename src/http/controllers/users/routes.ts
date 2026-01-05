import type { FastifyInstance } from "fastify";
import { register } from "./register.controller.js";
import { authenticate } from "./authenticate.controller.js";
import { profile } from "./profile.controller.js";

import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import { refresh } from "./refresh.controller.js";

export async function usersRoutes(app: FastifyInstance) {
  app.post("/users", register);
  app.post("/sessions", authenticate);

  app.patch("/token/refresh", refresh);
  //rota protegida que retorna o perfil do usuário autenticado
  app.get("/me", { onRequest: [verifyJWT] }, profile);
}
