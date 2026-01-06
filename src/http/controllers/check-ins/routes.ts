import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import type { FastifyInstance } from "fastify";
import { checkInUser } from "./create-check-in.controller.js";
import { validateCheckIn } from "./validade-check-in.controller.js";
import { historyCheckIn } from "./history-check-in.controller.js";
import { metricsCheckIn } from "./metrics-check-in.controller.js";
import { verifyUserRole } from "@/http/middlewares/verify-user-role.js";

export async function checkInsRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT); //as rotas daqui pra baixo somente os usuários autenticados podem acessar

  app.get("/check-ins/history", historyCheckIn);
  app.get("/check-ins/metrics", metricsCheckIn);

  app.post("/gyms/:gymId/check-ins", checkInUser);
  app.patch("/check-ins?:checkInId/validate", {onRequest: verifyUserRole("ADMIN")} , validateCheckIn);
}
