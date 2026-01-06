import type { FastifyInstance } from "fastify";
import { createGym } from "./create-gym.controller.js";
import { searchGyms } from "./search-gyms.controller.js";
import { nearbyGyms } from "./nearby-gyms.controller.js";
import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import { verifyUserRole } from "@/http/middlewares/verify-user-role.js";

export async function gymsRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT); //as rotas daqui pra baixo somente os usuários autenticados podem acessar

  app.get("/gyms/search", searchGyms);

  app.get("/gyms/nearby", nearbyGyms);

  app.post("/gyms", { onRequest: verifyUserRole("ADMIN") } ,  createGym);
}
