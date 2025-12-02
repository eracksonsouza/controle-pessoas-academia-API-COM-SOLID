import { prisma } from "@/lib/prisma.js";
import { hash } from "bcryptjs";

interface RegisterUseCaseRequest {
  name: string;
  email: string;
  password: string;
}

// SOLID -> Uncle Bob (clean code)
// D -> Dependency Inversion Principle

export class RegisterUseCase {
  constructor(private usersRepository: any) {}

  async execute({ name, email, password }: RegisterUseCaseRequest) {
    const password_hash = await hash(password, 6);

    const userWithSameEmail = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (userWithSameEmail) {
      throw new Error("E-mail already exist");
    }

    //const prismaUsersRepository = new PrismaUsersRepository();

    this.usersRepository.create({
      name,
      email,
      password_hash,
    });
  }
}
