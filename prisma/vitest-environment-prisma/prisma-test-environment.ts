import { randomUUID } from "node:crypto";
import "dotenv/config";
import type { Environment } from "vitest/environments";
import { execSync } from "node:child_process";
import { prisma } from "@/lib/prisma.js";

function generateDatabaseUrl(schema: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables");
  }

  const url = new URL(process.env.DATABASE_URL);
  url.searchParams.set("schema", schema);

  return url.toString();
}

let schema: string;

export default <Environment>(<unknown>{
  name: "prisma",
  transformMode: "ssr",
  async setup() {
    // Aqui você pode adicionar qualquer configuração necessária antes dos testes serem executados
    schema = randomUUID();
    const databaseUrl = generateDatabaseUrl(schema);

    process.env.DATABASE_URL = databaseUrl;

    console.log(`Using database schema: ${schema}`);
    execSync('npx prisma db push')
  },

  async teardown() {
    // Aqui você pode adicionar qualquer limpeza necessária após os testes serem executados
    await prisma.$executeRawUnsafe(
      `DROP SCHEMA IF EXISTS "${schema}" CASCADE;`
    );
    await prisma.$disconnect();
  },
});
