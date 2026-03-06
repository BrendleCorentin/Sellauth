import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Admin123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      passwordHash,
      role: "ADMIN"
    }
  });

  const products = [
    {
      name: "TrackrAI Pro",
      slug: "trackrai-pro",
      description: "Accès digital avec licence et téléchargement.",
      priceCents: 2900,
      currency: "eur",
      type: "license",
      downloadUrl: "/uploads/demo-installer.zip"
    },
    {
      name: "PowerCoach Elite",
      slug: "powercoach-elite",
      description: "Logiciel d'analyse powerlifting avec licence 1 machine.",
      priceCents: 4900,
      currency: "eur",
      type: "license",
      downloadUrl: "/uploads/demo-installer.zip"
    }
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product
    });
  }

  console.log("Seed terminé.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
