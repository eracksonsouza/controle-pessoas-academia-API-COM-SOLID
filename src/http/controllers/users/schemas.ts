import { z } from "zod";

// Request schemas
export const registerBodySchema = z.object({
  name: z.string().describe("Nome completo do usuário"),
  email: z.string().email().describe("Email válido do usuário"),
  password: z.string().min(6).describe("Senha com no mínimo 6 caracteres"),
});

export const authenticateBodySchema = z.object({
  email: z.string().email().describe("Email do usuário"),
  password: z.string().min(6).describe("Senha do usuário"),
});

// Response schemas
export const authenticateResponseSchema = z.object({
  token: z.string().describe("Token JWT de acesso (válido por 10 minutos)"),
});

export const profileResponseSchema = z.object({
  user: z.object({
    id: z.string().uuid(),
    name: z.string(),
    email: z.string().email(),
    role: z.enum(["ADMIN", "MEMBER"]),
    created_at: z.date(),
  }),
});

export const errorResponseSchema = z.object({
  message: z.string(),
});

export const validationErrorResponseSchema = z.object({
  message: z.string(),
  issues: z.any(),
});
