import type { CheckInsRepository } from "@/repositories/check-ins-repository.js";
import type { CheckIn } from "generated/prisma/browser.js";
import { ResourceNotFoundError } from "./errors/resource-not-found-error.js";
import dayjs from "dayjs";
import { LateCheckInValidationError } from "./errors/late-check-in-validation-error.js";

interface ValidateCheckInUseCaseRequest {
  checkInId: string;
}

interface ValidateCheckInUseCaseResponse {
  checkIn: CheckIn;
}

export class ValidadeCheckInUseCase {
  constructor(private checkInsRepository: CheckInsRepository) {}

  async execute({
    checkInId,
  }: ValidateCheckInUseCaseRequest): Promise<ValidateCheckInUseCaseResponse> {
    const checkIn = await this.checkInsRepository.findById(checkInId);

    if (!checkIn) {
      throw new ResourceNotFoundError();
    }

    const distanceInMinutesFromCheckInCreation = dayjs(new Date()).diff(
      checkIn.created_at,
      "minutes"
    );

    const MAX_MINUTES_FOR_CHECK_IN_VALIDATION = 20;

    if (
      distanceInMinutesFromCheckInCreation > MAX_MINUTES_FOR_CHECK_IN_VALIDATION
    ) {
      throw new LateCheckInValidationError();
    }

    //ai se tudo der certo, a gente valida o check-in
    checkIn.validated_at = new Date();

    // e salva o check-in validado no repositorio
    await this.checkInsRepository.save(checkIn);

    return {
      checkIn,
    };
  }
}
