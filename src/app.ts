import fastify from "fastify";
import { ZodError } from "zod";
import { env } from "./env/index.js";
import fastifyJwt from "@fastify/jwt";
import { usersRoutes } from "./http/controllers/users/routes.js";
import { gymsRoutes } from "./http/controllers/gyms/routes.js";
import { checkInUser } from "./http/controllers/check-ins/create-check-in.controller.js";
import { checkInsRoutes } from "./http/controllers/check-ins/routes.js";

export const app = fastify();

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
});

//trazendo as rotas de usuários e academias para o app principal
app.register(usersRoutes);
app.register(gymsRoutes);
app.register(checkInsRoutes);

app.setErrorHandler((error, _, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(404)
      .send({ message: "Validation error.", issues: error.format });
  }
  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
    //TODO: Mandar um log pra um ferramenta externa, como : DataDog/NewRelic/Sentry
  }

  return reply.status(500).send({ message: "Internal server error." });
});
