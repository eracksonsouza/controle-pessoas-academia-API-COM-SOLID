import type { FastifyInstance } from "fastify";
import { register } from "./controllers/register.controller.js";
import { authenticate } from "./controllers/authenticate.controller.js";
import { profile } from "./controllers/profile.js";
import { verifyJWT } from "./middlewares/verify-jwt.js";

export async function appRoutes(app: FastifyInstance) {
  app.post("/users", register);

  app.post("/sessions", authenticate);

  //rota protegida que retorna o perfil do usuário autenticado 
  app.get('/me', { onRequest: [verifyJWT] }, profile)
}
