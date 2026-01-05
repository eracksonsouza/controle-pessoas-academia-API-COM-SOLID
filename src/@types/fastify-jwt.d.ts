import "@fastify/jwt";

declare module "@fastify/jwt" {
  export interface FastifyJWT {
    //o usuário que estará presente no payload do token JWT quando ele for decodificado
    user: {
      sub: string; // ID do usuário
    };
  }
}
