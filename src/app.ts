import fastify from "fastify";
import { appRoutes } from "./http/routes.js";
import { ZodError } from "zod";
import { env } from "./env/index.js";
import fastifyJwt from "@fastify/jwt";

export const app = fastify();

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
})

app.register(appRoutes);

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
