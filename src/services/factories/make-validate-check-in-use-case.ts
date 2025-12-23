import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js";
import { ValidadeCheckInUseCase } from "../validate-check-in.js";

export function makeValidateCheckInUseCase() {
  const checkInsRepository = new PrismaCheckInsRepository();
  const validateCheckInUseCase = new ValidadeCheckInUseCase(checkInsRepository);

  return validateCheckInUseCase;
}
