import { verifyJWT } from "@/http/middlewares/verify-jwt.js";
import type { FastifyInstance } from "fastify";
import { checkInUser } from "./create-check-in.controller.js";

export async function checkInsRoutes(app: FastifyInstance) {
    app.addHook("onRequest", verifyJWT); //as rotas daqui pra baixo somente os usuários autenticados podem acessar

    app.post('/gyms/:gymId/check-ins', checkInUser)
}