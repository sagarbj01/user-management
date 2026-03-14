import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.user.deleteMany();

  // Seed users
  await prisma.user.createMany({
    data: [
      { name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
      { name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
      { name: 'Carol White', email: 'carol@example.com', role: 'User' },
      { name: 'David Brown', email: 'david@example.com', role: 'Admin' },
      { name: 'Eva Martinez', email: 'eva@example.com', role: 'User' },
    ],
  });

  console.log('✅ Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
