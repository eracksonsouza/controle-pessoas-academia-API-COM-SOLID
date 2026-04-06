"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/app.ts
var app_exports = {};
__export(app_exports, {
  app: () => app
});
module.exports = __toCommonJS(app_exports);
var import_fastify = __toESM(require("fastify"), 1);
var import_zod13 = require("zod");

// src/env/index.ts
var import_config = require("dotenv/config");
var import_zod = require("zod");
var envSchema = import_zod.z.object({
  NODE_ENV: import_zod.z.enum(["dev", "test", "production"]).default("dev"),
  JWT_SECRET: import_zod.z.string(),
  PORT: import_zod.z.coerce.number().default(3333),
  CORS_ORIGIN: import_zod.z.string().default("http://localhost:5173")
});
var _env = envSchema.safeParse(process.env);
if (_env.success === false) {
  console.error("Invalid environment variables", _env.error.format());
  throw new Error("Invalid environment variables");
}
var env = _env.data;

// src/app.ts
var import_jwt = __toESM(require("@fastify/jwt"), 1);
var import_cookie = __toESM(require("@fastify/cookie"), 1);
var import_swagger = __toESM(require("@fastify/swagger"), 1);
var import_fastify_api_reference = __toESM(require("@scalar/fastify-api-reference"), 1);

// src/http/controllers/users/register.controller.ts
var import_zod2 = require("zod");

// src/services/errors/user-already-exists-error.ts
var UserAlreadyExistsError = class extends Error {
  constructor() {
    super("E-mail already exists");
  }
};

// src/lib/prisma.ts
var import_config2 = require("dotenv/config");

// generated/prisma/client.ts
var process2 = require("process");
var path = __toESM(require("path"), 1);
var import_node_url = require("url");
var runtime3 = require("@prisma/client/runtime/client");

// generated/prisma/internal/class.ts
var runtime = __toESM(require("@prisma/client/runtime/client"), 1);
var config = {
  "previewFeatures": [],
  "clientVersion": "7.0.1",
  "engineVersion": "f09f2815f091dbba658cdcd2264306d88bb5bda6",
  "activeProvider": "postgresql",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?\n// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nenum Role {\n  ADMIN\n  MEMBER\n}\n\nmodel User {\n  id String @id @default(uuid())\n\n  name          String\n  email         String    @unique\n  password_hash String\n  role          Role      @default(MEMBER)\n  created_at    DateTime  @default(now())\n  checkIns      CheckIn[]\n\n  @@map("users")\n}\n\nmodel CheckIn {\n  id           String    @id @default(uuid())\n  created_at   DateTime  @default(now())\n  validated_at DateTime?\n\n  user    User   @relation(fields: [user_id], references: [id])\n  user_id String\n\n  gym    Gym    @relation(fields: [gym_id], references: [id])\n  gym_id String\n\n  @@map("check_ins")\n}\n\nmodel Gym {\n  id          String    @id @default(uuid())\n  title       String\n  description String?\n  phone       String?\n  latitude    Decimal\n  longitude   Decimal\n  checkIns    CheckIn[]\n\n  @@map("gyms")\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"password_hash","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"Role"},{"name":"created_at","kind":"scalar","type":"DateTime"},{"name":"checkIns","kind":"object","type":"CheckIn","relationName":"CheckInToUser"}],"dbName":"users"},"CheckIn":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"created_at","kind":"scalar","type":"DateTime"},{"name":"validated_at","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"CheckInToUser"},{"name":"user_id","kind":"scalar","type":"String"},{"name":"gym","kind":"object","type":"Gym","relationName":"CheckInToGym"},{"name":"gym_id","kind":"scalar","type":"String"}],"dbName":"check_ins"},"Gym":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"latitude","kind":"scalar","type":"Decimal"},{"name":"longitude","kind":"scalar","type":"Decimal"},{"name":"checkIns","kind":"object","type":"CheckIn","relationName":"CheckInToGym"}],"dbName":"gyms"}},"enums":{},"types":{}}');
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  }
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
var runtime2 = __toESM(require("@prisma/client/runtime/client"), 1);
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
var import_meta = {};
globalThis["__dirname"] = path.dirname((0, import_node_url.fileURLToPath)(import_meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var import_adapter_pg = require("@prisma/adapter-pg");
var adapter = new import_adapter_pg.PrismaPg({ connectionString: process.env.DATABASE_URL });
var prisma = new PrismaClient({
  adapter,
  log: env.NODE_ENV === "dev" ? ["query"] : []
});

// src/repositories/prisma/prisma-users-repository.ts
var PrismaUsersRepository = class {
  async findById(id) {
    const user = await prisma.user.findUnique({
      where: {
        id
      }
    });
    return user;
  }
  async findByEmail(email) {
    const user = await prisma.user.findUnique({
      where: {
        email
      }
    });
    return user;
  }
  async create(data) {
    const user = await prisma.user.create({
      data
    });
    return user;
  }
};

// src/services/register.ts
var import_bcryptjs = require("bcryptjs");
var RegisterUseCase = class {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }
  async execute({
    name,
    email,
    password
  }) {
    const password_hash = await (0, import_bcryptjs.hash)(password, 12);
    const userWithSameEmail = await this.usersRepository.findByEmail(email);
    if (userWithSameEmail) {
      throw new UserAlreadyExistsError();
    }
    const user = await this.usersRepository.create({
      name,
      email,
      password_hash
    });
    return {
      user
    };
  }
};

// src/services/factories/make-register-use-case.ts
function makeRegisterUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const registerUseCase = new RegisterUseCase(usersRepository);
  return registerUseCase;
}

// src/http/controllers/users/register.controller.ts
async function register(request, reply) {
  const registerBodySchema2 = import_zod2.z.object({
    name: import_zod2.z.string(),
    email: import_zod2.z.string().email(),
    password: import_zod2.z.string().min(6)
  });
  const { name, email, password } = registerBodySchema2.parse(request.body);
  try {
    const registerUseCase = makeRegisterUseCase();
    await registerUseCase.execute({
      name,
      email,
      password
    });
  } catch (error) {
    if (error instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ message: error.message });
    }
    throw error;
  }
  return reply.status(201).send();
}

// src/http/controllers/users/authenticate.controller.ts
var import_zod3 = require("zod");

// src/services/errors/invalid-credentials-error.ts
var InvalidCredentialsError = class extends Error {
  constructor() {
    super("Invalid Credentials.");
  }
};

// src/services/authenticate.ts
var import_bcryptjs2 = require("bcryptjs");
var AuthenticateUseCase = class {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  async execute({
    email,
    password
  }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new InvalidCredentialsError();
    }
    const doesPasswordMatches = await (0, import_bcryptjs2.compare)(password, user.password_hash);
    if (!doesPasswordMatches) {
      throw new InvalidCredentialsError();
    }
    return {
      user
    };
  }
};

// src/services/factories/make-authenticate-use-case.ts
function makeAuthenticateUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const authenticateUseCase = new AuthenticateUseCase(usersRepository);
  return authenticateUseCase;
}

// src/http/controllers/users/authenticate.controller.ts
async function authenticate(request, reply) {
  const authenticateBodySchema2 = import_zod3.z.object({
    email: import_zod3.z.string().email(),
    password: import_zod3.z.string().min(6)
  });
  const { email, password } = authenticateBodySchema2.parse(request.body);
  try {
    const authenticateUseCase = makeAuthenticateUseCase();
    const { user } = await authenticateUseCase.execute({
      email,
      password
    });
    const token = await reply.jwtSign(
      {
        role: user.role
      },
      {
        sign: {
          sub: user.id
        }
      }
    );
    const refreshToken = await reply.jwtSign(
      {
        role: user.role
      },
      {
        sign: {
          sub: user.id,
          expiresIn: "7d"
        }
      }
    );
    return reply.setCookie("refreshToken", refreshToken, {
      path: "/",
      secure: true,
      sameSite: true,
      httpOnly: true
    }).status(200).send({
      token
    });
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: error.message });
    }
    throw error;
  }
}

// src/services/get-user-profile.ts
var import_bcryptjs3 = require("bcryptjs");

// src/services/errors/resource-not-found-error.ts
var ResourceNotFoundError = class extends Error {
  constructor() {
    super("Resource not found.");
  }
};

// src/services/get-user-profile.ts
var GetUserProfileUseCase = class {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  async execute({
    userId
  }) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new ResourceNotFoundError();
    }
    return {
      user
    };
  }
};

// src/services/factories/make-get-user-profile-use-case.ts
function makeGetUserProfileUseCase() {
  const usersRepository = new PrismaUsersRepository();
  const getUserProfileUseCase = new GetUserProfileUseCase(usersRepository);
  return getUserProfileUseCase;
}

// src/http/controllers/users/profile.controller.ts
async function profile(request, reply) {
  const getUserProfile = makeGetUserProfileUseCase();
  const { user } = await getUserProfile.execute({
    userId: request.user.sub
  });
  return reply.status(200).send({ ...user, password_hash: void 0 });
}

// src/http/middlewares/verify-jwt.ts
async function verifyJWT(request, reply) {
  try {
    await request.jwtVerify();
  } catch (error) {
    return reply.status(401).send({ message: "Unauthorized" });
  }
}

// src/http/controllers/users/refresh.controller.ts
async function refresh(request, reply) {
  await request.jwtVerify({ onlyCookie: true });
  const { role } = request.user;
  const token = await reply.jwtSign(
    { role },
    {
      sign: {
        sub: request.user.sub
      }
    }
  );
  const refreshToken = await reply.jwtSign(
    { role },
    {
      sign: {
        sub: request.user.sub,
        expiresIn: "7d"
      }
    }
  );
  return reply.setCookie("refreshToken", refreshToken, {
    path: "/",
    secure: true,
    sameSite: true,
    httpOnly: true
  }).status(200).send({
    token
  });
}

// src/http/controllers/users/schemas.ts
var import_zod4 = require("zod");
var registerBodySchema = import_zod4.z.object({
  name: import_zod4.z.string().describe("Nome completo do usu\xE1rio"),
  email: import_zod4.z.string().email().describe("Email v\xE1lido do usu\xE1rio"),
  password: import_zod4.z.string().min(6).describe("Senha com no m\xEDnimo 6 caracteres")
});
var authenticateBodySchema = import_zod4.z.object({
  email: import_zod4.z.string().email().describe("Email do usu\xE1rio"),
  password: import_zod4.z.string().min(6).describe("Senha do usu\xE1rio")
});
var authenticateResponseSchema = import_zod4.z.object({
  token: import_zod4.z.string().describe("Token JWT de acesso (v\xE1lido por 10 minutos)")
});
var profileResponseSchema = import_zod4.z.object({
  user: import_zod4.z.object({
    id: import_zod4.z.string().uuid(),
    name: import_zod4.z.string(),
    email: import_zod4.z.string().email(),
    role: import_zod4.z.enum(["ADMIN", "MEMBER"]),
    created_at: import_zod4.z.date()
  })
});
var errorResponseSchema = import_zod4.z.object({
  message: import_zod4.z.string()
});
var validationErrorResponseSchema = import_zod4.z.object({
  message: import_zod4.z.string(),
  issues: import_zod4.z.any()
});

// src/http/controllers/users/routes.ts
var import_zod_to_json_schema = require("zod-to-json-schema");
async function usersRoutes(app2) {
  app2.post("/users", {
    schema: {
      summary: "Registrar novo usu\xE1rio",
      description: "Cria uma nova conta de usu\xE1rio no sistema",
      tags: ["users"],
      body: (0, import_zod_to_json_schema.zodToJsonSchema)(registerBodySchema),
      response: {
        201: {
          description: "Usu\xE1rio criado com sucesso",
          type: "null"
        },
        409: (0, import_zod_to_json_schema.zodToJsonSchema)(errorResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: register
  });
  app2.post("/sessions", {
    schema: {
      summary: "Autenticar usu\xE1rio",
      description: "Realiza login e retorna token JWT de acesso",
      tags: ["auth"],
      body: (0, import_zod_to_json_schema.zodToJsonSchema)(authenticateBodySchema),
      response: {
        200: (0, import_zod_to_json_schema.zodToJsonSchema)(authenticateResponseSchema, {
          $refStrategy: "none"
        }),
        400: (0, import_zod_to_json_schema.zodToJsonSchema)(errorResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: authenticate
  });
  app2.patch("/token/refresh", {
    schema: {
      summary: "Renovar token de acesso",
      description: "Gera novo token JWT usando refresh token do cookie",
      tags: ["auth"],
      response: {
        200: (0, import_zod_to_json_schema.zodToJsonSchema)(authenticateResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: refresh
  });
  app2.get("/me", {
    onRequest: [verifyJWT],
    schema: {
      summary: "Obter perfil do usu\xE1rio autenticado",
      description: "Retorna informa\xE7\xF5es do perfil do usu\xE1rio logado",
      tags: ["users"],
      security: [{ bearerAuth: [] }],
      response: {
        200: (0, import_zod_to_json_schema.zodToJsonSchema)(profileResponseSchema, {
          $refStrategy: "none"
        }),
        401: (0, import_zod_to_json_schema.zodToJsonSchema)(errorResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: profile
  });
}

// src/http/controllers/gyms/create-gym.controller.ts
var import_zod5 = require("zod");

// src/repositories/prisma/prisma-gyms-repository.ts
var PrismaGymsRepository = class {
  async findById(id) {
    const gymId = await prisma.gym.findUnique({
      where: { id }
    });
    return gymId;
  }
  async create(data) {
    const gym = await prisma.gym.create({
      data
    });
    return gym;
  }
  async findManyNearby(params) {
    const { latitude, longitude } = params;
    const gyms = await prisma.$queryRaw`
        SELECT * FROM gyms
        WHERE (6371 * acos(
          cos(radians(${latitude})) *
          cos(radians(latitude)) *
          cos(radians(longitude) - radians(${longitude})) +
          sin(radians(${latitude})) *
          sin(radians(latitude))
        )) <= 10
      `;
    return gyms;
  }
  async searchMany(query, page) {
    const gyms = await prisma.gym.findMany({
      where: {
        title: {
          contains: query,
          mode: "insensitive"
        }
      },
      take: 20,
      skip: (page - 1) * 20
    });
    return gyms;
  }
};

// src/services/create-gym.ts
var import_bcryptjs4 = require("bcryptjs");
var CreateGymUseCase = class {
  constructor(gymsRepository) {
    this.gymsRepository = gymsRepository;
  }
  async execute({
    title,
    description,
    phone,
    latitude,
    longitude
  }) {
    const gym = await this.gymsRepository.create({
      title,
      description,
      phone,
      latitude,
      longitude
    });
    return {
      gym
    };
  }
};

// src/services/factories/make-create-gym-use-case.ts
function makeCreateGymUseCase() {
  const gymsRepository = new PrismaGymsRepository();
  const createGymUseCase = new CreateGymUseCase(gymsRepository);
  return createGymUseCase;
}

// src/http/controllers/gyms/create-gym.controller.ts
async function createGym(request, reply) {
  const registerGymBodySchema = import_zod5.z.object({
    title: import_zod5.z.string(),
    description: import_zod5.z.string().nullable(),
    phone: import_zod5.z.string().nullable(),
    latitude: import_zod5.z.coerce.number().refine((value) => {
      return Math.abs(value) <= 90;
    }),
    longitude: import_zod5.z.coerce.number().refine((value) => {
      return Math.abs(value) <= 180;
    })
  });
  const { title, description, phone, latitude, longitude } = registerGymBodySchema.parse(request.body);
  const createGymUseCase = makeCreateGymUseCase();
  const { gym } = await createGymUseCase.execute({
    title,
    description,
    phone,
    latitude,
    longitude
  });
  return reply.status(201).send({ gym });
}

// src/http/controllers/gyms/search-gyms.controller.ts
var import_zod6 = require("zod");

// src/services/search-gyms.ts
var SearchGymsUseCase = class {
  constructor(gymsRepository) {
    this.gymsRepository = gymsRepository;
  }
  async execute({
    query,
    page
  }) {
    const gyms = await this.gymsRepository.searchMany(query, page);
    return { gyms };
  }
};

// src/services/factories/make-search-gyms-use-case.ts
function makeSearchGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository();
  const searchGymsUseCase = new SearchGymsUseCase(gymsRepository);
  return searchGymsUseCase;
}

// src/http/controllers/gyms/search-gyms.controller.ts
async function searchGyms(request, reply) {
  const searchGymsQuerySchema2 = import_zod6.z.object({
    query: import_zod6.z.string(),
    page: import_zod6.z.coerce.number().min(1).int().positive().default(1)
  });
  const { query, page } = searchGymsQuerySchema2.parse(request.query);
  const searchGymsUseCase = makeSearchGymsUseCase();
  const { gyms } = await searchGymsUseCase.execute({
    query,
    page
  });
  return reply.status(200).send({ gyms });
}

// src/http/controllers/gyms/nearby-gyms.controller.ts
var import_zod7 = require("zod");

// src/services/fetch-nearby-gyms.ts
var FetchNearbyGymsUseCase = class {
  constructor(gymsRepository) {
    this.gymsRepository = gymsRepository;
  }
  async execute({
    userLatitude,
    userLongitude,
    page
  }) {
    const gyms = await this.gymsRepository.findManyNearby({
      latitude: userLatitude,
      longitude: userLongitude,
      page
    });
    return { gyms };
  }
};

// src/services/factories/make-fetch-nearby-gyms-use-case.ts
function makeFetchNearbyGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository();
  const fetchNearbyGymsUseCase = new FetchNearbyGymsUseCase(gymsRepository);
  return fetchNearbyGymsUseCase;
}

// src/http/controllers/gyms/nearby-gyms.controller.ts
async function nearbyGyms(request, reply) {
  const nearbyGymsQuerySchema2 = import_zod7.z.object({
    latitude: import_zod7.z.coerce.number(),
    longitude: import_zod7.z.coerce.number(),
    page: import_zod7.z.coerce.number().int().positive().default(1)
  });
  const { latitude, longitude, page } = nearbyGymsQuerySchema2.parse(
    request.query
  );
  const fetchNearbyGymsUseCase = makeFetchNearbyGymsUseCase();
  const { gyms } = await fetchNearbyGymsUseCase.execute({
    userLatitude: latitude,
    userLongitude: longitude,
    page
  });
  return reply.status(200).send({ gyms });
}

// src/http/middlewares/verify-user-role.ts
function verifyUserRole(roleToVerify) {
  return async (request, reply) => {
    const { role } = request.user;
    if (role !== roleToVerify) {
      return reply.status(403).send({ message: "Forbidden" });
    }
  };
}

// src/http/controllers/gyms/schemas.ts
var import_zod8 = require("zod");
var createGymBodySchema = import_zod8.z.object({
  title: import_zod8.z.string().describe("Nome da academia"),
  description: import_zod8.z.string().nullable().describe("Descri\xE7\xE3o da academia (opcional)"),
  phone: import_zod8.z.string().nullable().describe("Telefone da academia (opcional)"),
  latitude: import_zod8.z.coerce.number().refine((value) => Math.abs(value) <= 90).describe("Latitude da localiza\xE7\xE3o"),
  longitude: import_zod8.z.coerce.number().refine((value) => Math.abs(value) <= 180).describe("Longitude da localiza\xE7\xE3o")
});
var searchGymsQuerySchema = import_zod8.z.object({
  query: import_zod8.z.string().describe("Termo de busca (nome da academia)"),
  page: import_zod8.z.coerce.number().min(1).int().positive().default(1).describe("N\xFAmero da p\xE1gina (pagina\xE7\xE3o)")
});
var nearbyGymsQuerySchema = import_zod8.z.object({
  latitude: import_zod8.z.coerce.number().describe("Latitude do usu\xE1rio"),
  longitude: import_zod8.z.coerce.number().describe("Longitude do usu\xE1rio"),
  page: import_zod8.z.coerce.number().int().positive().default(1).describe("N\xFAmero da p\xE1gina (pagina\xE7\xE3o)")
});
var gymSchema = import_zod8.z.object({
  id: import_zod8.z.string().uuid(),
  title: import_zod8.z.string(),
  description: import_zod8.z.string().nullable(),
  phone: import_zod8.z.string().nullable(),
  latitude: import_zod8.z.number(),
  longitude: import_zod8.z.number()
});
var createGymResponseSchema = import_zod8.z.object({
  gym: gymSchema
});
var gymsListResponseSchema = import_zod8.z.object({
  gyms: import_zod8.z.array(gymSchema)
});

// src/http/controllers/gyms/routes.ts
var import_zod_to_json_schema2 = require("zod-to-json-schema");
async function gymsRoutes(app2) {
  app2.addHook("onRequest", verifyJWT);
  app2.get("/gyms/search", {
    schema: {
      summary: "Buscar academias por nome",
      description: "Busca academias filtrando por nome (paginado)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      querystring: (0, import_zod_to_json_schema2.zodToJsonSchema)(searchGymsQuerySchema),
      response: {
        200: (0, import_zod_to_json_schema2.zodToJsonSchema)(gymsListResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: searchGyms
  });
  app2.get("/gyms/nearby", {
    schema: {
      summary: "Buscar academias pr\xF3ximas",
      description: "Busca academias pr\xF3ximas \xE0 localiza\xE7\xE3o informada (at\xE9 10km)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      querystring: (0, import_zod_to_json_schema2.zodToJsonSchema)(nearbyGymsQuerySchema),
      response: {
        200: (0, import_zod_to_json_schema2.zodToJsonSchema)(gymsListResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: nearbyGyms
  });
  app2.post("/gyms", {
    onRequest: verifyUserRole("ADMIN"),
    schema: {
      summary: "Criar nova academia (Admin)",
      description: "Cria uma nova academia no sistema (requer role ADMIN)",
      tags: ["gyms"],
      security: [{ bearerAuth: [] }],
      body: (0, import_zod_to_json_schema2.zodToJsonSchema)(createGymBodySchema),
      response: {
        201: (0, import_zod_to_json_schema2.zodToJsonSchema)(createGymResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: createGym
  });
}

// src/http/controllers/check-ins/create-check-in.controller.ts
var import_zod9 = require("zod");

// src/repositories/prisma/prisma-check-ins-repository.ts
var import_dayjs = __toESM(require("dayjs"), 1);
var PrismaCheckInsRepository = class {
  async create(data) {
    const checkIn = await prisma.checkIn.create({
      data
    });
    return checkIn;
  }
  async findById(id) {
    const checkIn = await prisma.checkIn.findUnique({
      where: { id }
    });
    return checkIn;
  }
  async save(data) {
    const updatedCheckIn = await prisma.checkIn.update({
      where: {
        id: data.id
      },
      data
    });
    return updatedCheckIn;
  }
  async findManyByUserId(userId, page) {
    const checkIns = await prisma.checkIn.findMany({
      where: {
        user_id: userId
      },
      skip: (page - 1) * 20,
      take: 20
    });
    return checkIns;
  }
  async countByUserId(userId) {
    const count = await prisma.checkIn.count({
      where: {
        user_id: userId
      }
    });
    return count;
  }
  async findByUserIdOnDate(userId, date) {
    const startOfDay = (0, import_dayjs.default)(date).startOf("date");
    const endOfDay = (0, import_dayjs.default)(date).endOf("date");
    const checkIn = await prisma.checkIn.findFirst({
      where: {
        user_id: userId,
        created_at: {
          gte: startOfDay.toDate(),
          lte: endOfDay.toDate()
        }
      }
    });
    return checkIn;
  }
};

// src/utils/get-distance-between-coordinates.ts
function getDistanceBetweenCoordinates(from, to) {
  if (from.latitude === to.latitude && from.longitude === to.longitude) {
    return 0;
  }
  const fromRadian = Math.PI * from.latitude / 180;
  const toRadian = Math.PI * to.latitude / 180;
  const theta = from.longitude - to.longitude;
  const radTheta = Math.PI * theta / 180;
  let dist = Math.sin(fromRadian) * Math.sin(toRadian) + Math.cos(fromRadian) * Math.cos(toRadian) * Math.cos(radTheta);
  if (dist > 1) {
    dist = 1;
  }
  dist = Math.acos(dist);
  dist = dist * 180 / Math.PI;
  dist = dist * 60 * 1.1515;
  dist = dist * 1.609344;
  return dist;
}

// src/services/errors/max-number-of-check-ins-error.ts
var MaxNumberOfCheckInsError = class extends Error {
  constructor() {
    super("Max number of check-ins exceeded");
  }
};

// src/services/errors/max-distance-error.ts
var MaxDistanceError = class extends Error {
  constructor() {
    super("Max distance exceeded");
  }
};

// src/services/check-in.ts
var CheckInUseCase = class {
  constructor(checkInsRepository, gymsRepository) {
    this.checkInsRepository = checkInsRepository;
    this.gymsRepository = gymsRepository;
  }
  async execute({
    userId,
    gymId,
    userLatitude,
    userLongitude
  }) {
    const gym = await this.gymsRepository.findById(gymId);
    if (!gym) {
      throw new ResourceNotFoundError();
    }
    const distance = getDistanceBetweenCoordinates(
      { latitude: userLatitude, longitude: userLongitude },
      { latitude: gym.latitude.toNumber(), longitude: gym.longitude.toNumber() }
    );
    const MAX_DISTANCE_IN_KILOMETERS = 0.1;
    if (distance > MAX_DISTANCE_IN_KILOMETERS) {
      throw new MaxDistanceError();
    }
    const checkInOnSameDay = await this.checkInsRepository.findByUserIdOnDate(
      userId,
      /* @__PURE__ */ new Date()
    );
    if (checkInOnSameDay) {
      throw new MaxNumberOfCheckInsError();
    }
    const checkIn = await this.checkInsRepository.create({
      user_id: userId,
      gym_id: gymId
    });
    return { checkIn };
  }
};

// src/services/factories/make-check-in-use-case.ts
function makeCheckInUseCase() {
  const checkInsRepository = new PrismaCheckInsRepository();
  const gymsRepository = new PrismaGymsRepository();
  const checkInUseCase = new CheckInUseCase(checkInsRepository, gymsRepository);
  return checkInUseCase;
}

// src/http/controllers/check-ins/create-check-in.controller.ts
async function checkInUser(request, reply) {
  const createCheckInParamsSchema2 = import_zod9.z.object({
    gymId: import_zod9.z.string().uuid()
  });
  const createCheckInBodySchema2 = import_zod9.z.object({
    userLatitude: import_zod9.z.coerce.number().refine((value) => {
      return value >= -90 && value <= 90;
    }, { message: "Latitude must be between -90 and 90." }),
    userLongitude: import_zod9.z.coerce.number().refine((value) => {
      return value >= -180 && value <= 180;
    }, { message: "Longitude must be between -180 and 180." })
  });
  const { gymId } = createCheckInParamsSchema2.parse(request.params);
  const checkInUseCase = makeCheckInUseCase();
  const { userLatitude, userLongitude } = createCheckInBodySchema2.parse(request.body);
  await checkInUseCase.execute({
    gymId,
    userId: request.user.sub,
    userLatitude,
    userLongitude
  });
  return reply.status(201).send();
}

// src/http/controllers/check-ins/validade-check-in.controller.ts
var import_zod10 = require("zod");

// src/services/validate-check-in.ts
var import_dayjs2 = __toESM(require("dayjs"), 1);

// src/services/errors/late-check-in-validation-error.ts
var LateCheckInValidationError = class extends Error {
  constructor() {
    super("Check-in can only be validated until 20 minutes after its creation.");
  }
};

// src/services/validate-check-in.ts
var ValidadeCheckInUseCase = class {
  constructor(checkInsRepository) {
    this.checkInsRepository = checkInsRepository;
  }
  async execute({
    checkInId
  }) {
    const checkIn = await this.checkInsRepository.findById(checkInId);
    if (!checkIn) {
      throw new ResourceNotFoundError();
    }
    const distanceInMinutesFromCheckInCreation = (0, import_dayjs2.default)(/* @__PURE__ */ new Date()).diff(
      checkIn.created_at,
      "minutes"
    );
    const MAX_MINUTES_FOR_CHECK_IN_VALIDATION = 20;
    if (distanceInMinutesFromCheckInCreation > MAX_MINUTES_FOR_CHECK_IN_VALIDATION) {
      throw new LateCheckInValidationError();
    }
    checkIn.validated_at = /* @__PURE__ */ new Date();
    await this.checkInsRepository.save(checkIn);
    return {
      checkIn
    };
  }
};

// src/services/factories/make-validate-check-in-use-case.ts
function makeValidateCheckInUseCase() {
  const checkInsRepository = new PrismaCheckInsRepository();
  const validateCheckInUseCase = new ValidadeCheckInUseCase(checkInsRepository);
  return validateCheckInUseCase;
}

// src/http/controllers/check-ins/validade-check-in.controller.ts
async function validateCheckIn(request, reply) {
  const validateCheckInParamsSchema2 = import_zod10.z.object({
    checkInId: import_zod10.z.string().uuid()
  });
  const { checkInId } = validateCheckInParamsSchema2.parse(request.params);
  const validateCheckInUseCase = makeValidateCheckInUseCase();
  await validateCheckInUseCase.execute({
    checkInId
  });
  return reply.status(204).send();
}

// src/http/controllers/check-ins/history-check-in.controller.ts
var import_zod11 = require("zod");

// src/services/fetch-user-check-ins-history.ts
var FetchUserCheckInsHistoryUseCase = class {
  constructor(checkInsRepository) {
    this.checkInsRepository = checkInsRepository;
  }
  async execute({
    userId,
    page
  }) {
    const checkIns = await this.checkInsRepository.findManyByUserId(
      userId,
      page
    );
    return { checkIns };
  }
};

// src/services/factories/make-fetch-user-check-ins-history-use-case.ts
function makeFetchUserCheckInsHistoryUseCase() {
  const checkInsRepository = new PrismaCheckInsRepository();
  const fetchUserCheckInsHistoryUseCase = new FetchUserCheckInsHistoryUseCase(checkInsRepository);
  return fetchUserCheckInsHistoryUseCase;
}

// src/http/controllers/check-ins/history-check-in.controller.ts
async function historyCheckIn(request, reply) {
  const checkInHistoryQuerySchema2 = import_zod11.z.object({
    page: import_zod11.z.coerce.number().min(1).default(1)
  });
  const { page } = checkInHistoryQuerySchema2.parse(request.query);
  const fetchUserCheckInsUseCase = makeFetchUserCheckInsHistoryUseCase();
  const { checkIns } = await fetchUserCheckInsUseCase.execute({
    userId: request.user.sub,
    page
  });
  return reply.status(200).send({
    checkIns
  });
}

// src/services/get-user-metrics.ts
var GetUserMetricsUseCase = class {
  constructor(checkInsRepository) {
    this.checkInsRepository = checkInsRepository;
  }
  async execute({
    userId
  }) {
    const checkInsCount = await this.checkInsRepository.countByUserId(
      userId
    );
    return { checkInsCount };
  }
};

// src/services/factories/make-get-user-metrics-use-case.ts
function makeGetUserMetricsUseCase() {
  const checkInsRepository = new PrismaCheckInsRepository();
  const getUserMetricsUseCase = new GetUserMetricsUseCase(checkInsRepository);
  return getUserMetricsUseCase;
}

// src/http/controllers/check-ins/metrics-check-in.controller.ts
async function metricsCheckIn(request, reply) {
  const getUserMetricsUseCase = makeGetUserMetricsUseCase();
  const { checkInsCount } = await getUserMetricsUseCase.execute({
    userId: request.user.sub
  });
  return reply.status(200).send({
    checkInsCount
  });
}

// src/http/controllers/check-ins/schemas.ts
var import_zod12 = require("zod");
var createCheckInParamsSchema = import_zod12.z.object({
  gymId: import_zod12.z.string().uuid().describe("ID da academia")
});
var createCheckInBodySchema = import_zod12.z.object({
  userLatitude: import_zod12.z.coerce.number().refine((value) => value >= -90 && value <= 90).describe("Latitude do usu\xE1rio"),
  userLongitude: import_zod12.z.coerce.number().refine((value) => value >= -180 && value <= 180).describe("Longitude do usu\xE1rio")
});
var validateCheckInParamsSchema = import_zod12.z.object({
  checkInId: import_zod12.z.string().uuid().describe("ID do check-in a validar")
});
var checkInHistoryQuerySchema = import_zod12.z.object({
  page: import_zod12.z.coerce.number().min(1).default(1).describe("N\xFAmero da p\xE1gina")
});
var checkInSchema = import_zod12.z.object({
  id: import_zod12.z.string().uuid(),
  user_id: import_zod12.z.string().uuid(),
  gym_id: import_zod12.z.string().uuid(),
  validated_at: import_zod12.z.date().nullable(),
  created_at: import_zod12.z.date()
});
var checkInsListResponseSchema = import_zod12.z.object({
  checkIns: import_zod12.z.array(checkInSchema)
});
var metricsResponseSchema = import_zod12.z.object({
  checkInsCount: import_zod12.z.number().int().describe("Total de check-ins realizados pelo usu\xE1rio")
});

// src/http/controllers/check-ins/routes.ts
var import_zod_to_json_schema3 = require("zod-to-json-schema");
async function checkInsRoutes(app2) {
  app2.addHook("onRequest", verifyJWT);
  app2.get("/check-ins/history", {
    schema: {
      summary: "Hist\xF3rico de check-ins do usu\xE1rio",
      description: "Lista todos os check-ins realizados pelo usu\xE1rio autenticado (paginado)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      querystring: (0, import_zod_to_json_schema3.zodToJsonSchema)(checkInHistoryQuerySchema),
      response: {
        200: (0, import_zod_to_json_schema3.zodToJsonSchema)(checkInsListResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: historyCheckIn
  });
  app2.get("/check-ins/metrics", {
    schema: {
      summary: "M\xE9tricas de check-ins do usu\xE1rio",
      description: "Retorna o total de check-ins realizados pelo usu\xE1rio autenticado",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      response: {
        200: (0, import_zod_to_json_schema3.zodToJsonSchema)(metricsResponseSchema, {
          $refStrategy: "none"
        })
      }
    },
    handler: metricsCheckIn
  });
  app2.post("/gyms/:gymId/check-ins", {
    schema: {
      summary: "Realizar check-in em academia",
      description: "Registra check-in do usu\xE1rio em uma academia (valida dist\xE2ncia m\xE1xima de 100m)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      params: (0, import_zod_to_json_schema3.zodToJsonSchema)(createCheckInParamsSchema),
      body: (0, import_zod_to_json_schema3.zodToJsonSchema)(createCheckInBodySchema),
      response: {
        201: {
          description: "Check-in realizado com sucesso",
          type: "null"
        }
      }
    },
    handler: checkInUser
  });
  app2.patch("/check-ins/:checkInId/validate", {
    onRequest: verifyUserRole("ADMIN"),
    schema: {
      summary: "Validar check-in (Admin)",
      description: "Valida um check-in espec\xEDfico (requer role ADMIN, at\xE9 20 minutos ap\xF3s cria\xE7\xE3o)",
      tags: ["check-ins"],
      security: [{ bearerAuth: [] }],
      params: (0, import_zod_to_json_schema3.zodToJsonSchema)(validateCheckInParamsSchema),
      response: {
        200: {
          description: "Check-in validado com sucesso",
          type: "null"
        }
      }
    },
    handler: validateCheckIn
  });
}

// src/app.ts
var import_cors = __toESM(require("@fastify/cors"), 1);
var app = (0, import_fastify.default)();
app.register(import_cors.default, {
  origin: env.CORS_ORIGIN,
  credentials: true
});
app.register(import_swagger.default, {
  openapi: {
    info: {
      title: "GymPass Style API",
      description: "API para gerenciamento de check-ins em academias (estilo GymPass) com autentica\xE7\xE3o JWT e controle de acesso baseado em roles.",
      version: "1.0.0"
    },
    servers: [
      {
        url: "http://localhost:3333",
        description: "Servidor de desenvolvimento"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  }
});
app.register(import_fastify_api_reference.default, {
  routePrefix: "/docs",
  configuration: {
    theme: "purple"
  }
});
app.register(import_jwt.default, {
  secret: env.JWT_SECRET,
  cookie: {
    cookieName: "refreshToken",
    signed: false
  },
  sign: {
    expiresIn: "10m"
  }
});
app.register(import_cookie.default);
app.register(usersRoutes);
app.register(gymsRoutes);
app.register(checkInsRoutes);
app.setErrorHandler((error, _, reply) => {
  if (error instanceof import_zod13.ZodError) {
    return reply.status(422).send({ message: "Validation error.", issues: error.issues });
  }
  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
  }
  return reply.status(500).send({ message: "Internal server error." });
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  app
});
