import { z } from "zod";

// Request schemas
export const createCheckInParamsSchema = z.object({
  gymId: z.string().uuid().describe("ID da academia"),
});

export const createCheckInBodySchema = z.object({
  userLatitude: z.coerce
    .number()
    .refine((value) => value >= -90 && value <= 90)
    .describe("Latitude do usuário"),
  userLongitude: z.coerce
    .number()
    .refine((value) => value >= -180 && value <= 180)
    .describe("Longitude do usuário"),
});

export const validateCheckInParamsSchema = z.object({
  checkInId: z.string().uuid().describe("ID do check-in a validar"),
});

export const checkInHistoryQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1).describe("Número da página"),
});

// Response schemas
export const checkInSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  gym_id: z.string().uuid(),
  validated_at: z.date().nullable(),
  created_at: z.date(),
});

export const checkInsListResponseSchema = z.object({
  checkIns: z.array(checkInSchema),
});

export const metricsResponseSchema = z.object({
  checkInsCount: z
    .number()
    .int()
    .describe("Total de check-ins realizados pelo usuário"),
});
