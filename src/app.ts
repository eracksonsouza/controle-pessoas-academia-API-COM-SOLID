import fastify from "fastify";
import { ZodError } from "zod";
import { env } from "./env/index.js";
import fastifyJwt from "@fastify/jwt";
import fastifyCookie from "@fastify/cookie";
import { usersRoutes } from "./http/controllers/users/routes.js";
import { gymsRoutes } from "./http/controllers/gyms/routes.js";
import { checkInsRoutes } from "./http/controllers/check-ins/routes.js";

export const app = fastify();

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
  cookie: {
    cookieName: "refreshToken",
    //o signined indica se o cookie deve ser assinado ou não pelo servidor E ELE SENDO FALSE ELE NAO SERA ASSINADO , FAZENDO COM QUE QUALQUER UM POSSA LER O CONTEUDO DO COOKIE

    signed: false,
  },
  sign: {
    expiresIn: "10m",
  },
});

app.register(fastifyCookie);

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
