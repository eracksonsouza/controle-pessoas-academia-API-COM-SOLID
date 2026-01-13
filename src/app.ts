import fastify from "fastify";
import { ZodError } from "zod";
import { env } from "./env/index.js";
import fastifyJwt from "@fastify/jwt";
import fastifyCookie from "@fastify/cookie";
import fastifySwagger from "@fastify/swagger";
import fastifyScalar from "@scalar/fastify-api-reference";
import { usersRoutes } from "./http/controllers/users/routes.js";
import { gymsRoutes } from "./http/controllers/gyms/routes.js";
import { checkInsRoutes } from "./http/controllers/check-ins/routes.js";
import cors from "@fastify/cors";

export const app = fastify();

await app.register(cors, {
  origin: "http://localhost:5173",
  credentials: true,
});

// Swagger para gerar spec OpenAPI
app.register(fastifySwagger, {
  openapi: {
    info: {
      title: "GymPass Style API",
      description:
        "API para gerenciamento de check-ins em academias (estilo GymPass) com autenticação JWT e controle de acesso baseado em roles.",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3333",
        description: "Servidor de desenvolvimento",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
});

// Scalar UI para documentação interativa
app.register(fastifyScalar, {
  routePrefix: "/docs",
  configuration: {
    theme: "purple",
  },
});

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
