import { z } from "zod";

// Request schemas
export const createGymBodySchema = z.object({
  title: z.string().describe("Nome da academia"),
  description: z
    .string()
    .nullable()
    .describe("Descrição da academia (opcional)"),
  phone: z.string().nullable().describe("Telefone da academia (opcional)"),
  latitude: z.coerce
    .number()
    .refine((value) => Math.abs(value) <= 90)
    .describe("Latitude da localização"),
  longitude: z.coerce
    .number()
    .refine((value) => Math.abs(value) <= 180)
    .describe("Longitude da localização"),
});

export const searchGymsQuerySchema = z.object({
  query: z.string().describe("Termo de busca (nome da academia)"),
  page: z.coerce
    .number()
    .min(1)
    .int()
    .positive()
    .default(1)
    .describe("Número da página (paginação)"),
});

export const nearbyGymsQuerySchema = z.object({
  latitude: z.coerce.number().describe("Latitude do usuário"),
  longitude: z.coerce.number().describe("Longitude do usuário"),
  page: z.coerce
    .number()
    .int()
    .positive()
    .default(1)
    .describe("Número da página (paginação)"),
});

// Response schemas
export const gymSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  phone: z.string().nullable(),
  latitude: z.number(),
  longitude: z.number(),
});

export const createGymResponseSchema = z.object({
  gym: gymSchema,
});

export const gymsListResponseSchema = z.object({
  gyms: z.array(gymSchema),
});
