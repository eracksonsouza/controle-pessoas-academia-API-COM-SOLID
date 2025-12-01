import { prisma } from "@/lib/prisma.js";
import { hash } from "bcryptjs";

interface RegisterUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

export async function registerUseCase({
  name,
  email,
  password,
}: RegisterUseCaseRequest) {
  const password_hash = await hash(password, 6);

  //Verificando se se ja existe um usuario com o mesmo email cadastrado pra fazer a validação
  const userWithSameEmail = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (userWithSameEmail) {
    throw new Error ('E-mail already exist')
  }

  await prisma.user.create({
    data: {
      name,
      email,
      password_hash,
    },
  });
}
