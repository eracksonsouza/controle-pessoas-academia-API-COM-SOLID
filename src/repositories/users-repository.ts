import type { Prisma, User } from "generated/prisma/browser.js";

//o motivo do uso da interface aqui eh para armazenar o contrato que a classe PrismaUsersRepository deve seguir
// diferença entre interface e type sao que interface so pode ser usada para descrever a forma de um objeto, enquanto type pode descrever outros tipos como uniões e interseções.
export interface UsersRepository {
  findByEmail(email: string): Promise<User | null>;
  create(data: Prisma.UserCreateInput): Promise<User>;
}
