const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  const email = process.env.DEMO_EMAIL || 'demo@dashboard.com';
  const rawPassword = process.env.DEMO_PASSWORD || 'Demo123!';
  const hashedPassword = await bcrypt.hash(rawPassword, 12);

  await prisma.user.upsert({
    where: { email },
    update: {},          // Don't overwrite if already exists
    create: {
      email,
      name: 'Demo Admin',
      password: hashedPassword,
      role: 'ADMIN',
      status: 'active',
      emailVerified: true,
      isDemo: true,
    },
  });

  console.log(`✅ Demo user seeded: ${email}`);
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
