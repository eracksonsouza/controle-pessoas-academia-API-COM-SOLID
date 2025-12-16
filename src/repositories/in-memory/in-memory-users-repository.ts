//com esse arquivo eu to criando um repositorio em memoria para testes unitarios
// isso evita de eu ter que usar o banco de dados real durante os testes unitarios
// o que deixaria os testes mais lentos e dependentes do estado do banco de dados

import type { Prisma, User } from "generated/prisma/browser.js";
import type { UserCreateInput } from "generated/prisma/models.js";
import type { UsersRepository } from "../users-repository.js";
import { randomUUID } from "node:crypto";

export class InMemoryUsersRepository implements UsersRepository {
  public items: User[] = [];

  async findById(id: string) {
    const user = this.items.find((item) => item.id === id);
    if (!user) {
      return null;
    }

    return user;
  }

  async findByEmail(email: string) {
    const user = this.items.find((item) => item.email === email);
    if (!user) {
      return null;
    }

    return user;
  }

  async create(data: Prisma.UserCreateInput) {
    const user: User = {
      id: randomUUID(),
      name: data.name,
      email: data.email,
      password_hash: data.password_hash,
      created_at: new Date(),
    };

    this.items.push(user);

    return user;
  }
}
