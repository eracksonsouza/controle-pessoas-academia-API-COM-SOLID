import { randomUUID } from "node:crypto";
import "dotenv/config";
import type { Environment } from "vitest/environments";
import { execSync } from "node:child_process";
import { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

function generateDatabaseUrl(schema: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined in environment variables");
  }

  const url = new URL(process.env.DATABASE_URL);
  url.searchParams.set("schema", schema);

  return url.toString();
}

let schema: string;
let prisma: PrismaClient;

export default {
  name: "prisma",
  transformMode: "ssr",
  async setup() {
    schema = randomUUID();
    const databaseUrl = generateDatabaseUrl(schema);

    process.env.DATABASE_URL = databaseUrl;

    console.log(`Using database schema: ${schema}`);
    execSync("npx prisma db push");

    const adapter = new PrismaPg({ connectionString: databaseUrl });
    prisma = new PrismaClient({ adapter });

    return {
      teardown: async () => {
        await prisma.$executeRawUnsafe(
          `DROP SCHEMA IF EXISTS "${schema}" CASCADE;`
        );
        await prisma.$disconnect();
      },
    };
  },
} satisfies Environment;
