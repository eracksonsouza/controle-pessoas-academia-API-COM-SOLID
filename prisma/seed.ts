import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // Limpar dados existentes (opcional - comente se quiser manter dados)
  // await prisma.checkIn.deleteMany()
  // await prisma.gym.deleteMany()
  // await prisma.user.deleteMany()

  // Criar usuário ADMIN
  const adminPassword = await hash("123456", 6);
  const admin = await prisma.user.upsert({
    where: { email: "admin@gympass.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@gympass.com",
      password_hash: adminPassword,
      role: "ADMIN",
    },
  });
  console.log("✅ Admin created:", admin.email);

  // Criar usuário MEMBER
  const memberPassword = await hash("123456", 6);
  const member = await prisma.user.upsert({
    where: { email: "member@gympass.com" },
    update: {},
    create: {
      name: "Member User",
      email: "member@gympass.com",
      password_hash: memberPassword,
      role: "MEMBER",
    },
  });
  console.log("✅ Member created:", member.email);

  // Criar academias
  const gyms = [
    {
      title: "SmartFit Centro",
      description:
        "Academia completa no centro da cidade com equipamentos modernos",
      phone: "11999999999",
      latitude: -23.5505199,
      longitude: -46.6333094,
    },
    {
      title: "Academia Corpo em Forma",
      description: "Treinos personalizados e aulas de spinning",
      phone: "11988888888",
      latitude: -23.552,
      longitude: -46.634,
    },
    {
      title: "Fitness Plus",
      description: "Academia 24 horas com musculação e CrossFit",
      phone: "11977777777",
      latitude: -23.549,
      longitude: -46.632,
    },
    {
      title: "Gym Station Paulista",
      description:
        "Localizada na Avenida Paulista, ideal para quem trabalha na região",
      phone: "11966666666",
      latitude: -23.5629,
      longitude: -46.6544,
    },
    {
      title: "Power Gym Vila Mariana",
      description: "Academia focada em musculação e treino funcional",
      phone: "11955555555",
      latitude: -23.588,
      longitude: -46.635,
    },
  ];

  for (const gymData of gyms) {
    const gym = await prisma.gym.create({
      data: gymData,
    });
    console.log("✅ Gym created:", gym.title);
  }

  console.log("🎉 Seeding completed!");
  console.log("\n📋 Credentials:");
  console.log("   Admin: admin@gympass.com / 123456");
  console.log("   Member: member@gympass.com / 123456");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
