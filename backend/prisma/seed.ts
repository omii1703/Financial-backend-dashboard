import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.record.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create categories
  const salaryCategory = await prisma.category.create({
    data: { name: 'Salary' },
  });

  const expenseCategory = await prisma.category.create({
    data: { name: 'Expenses' },
  });

  const investmentCategory = await prisma.category.create({
    data: { name: 'Investment' },
  });

  // Create demo users (one per role)
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: await bcryptjs.hash('admin123', 10),
      role: 'ADMIN',
      active: true,
    },
  });

  const analystUser = await prisma.user.create({
    data: {
      email: 'analyst@example.com',
      name: 'Analyst User',
      password: await bcryptjs.hash('analyst123', 10),
      role: 'ANALYST',
      active: true,
    },
  });

  const viewerUser = await prisma.user.create({
    data: {
      email: 'viewer@example.com',
      name: 'Viewer User',
      password: await bcryptjs.hash('viewer123', 10),
      role: 'VIEWER',
      active: true,
    },
  });

  // Create sample records
  const now = new Date();
  
  await prisma.record.createMany({
    data: [
      {
        userId: viewerUser.id,
        categoryId: salaryCategory.id,
        type: 'INCOME',
        amount: 5000,
        description: 'Monthly salary',
        date: new Date(now.getFullYear(), now.getMonth(), 1),
      },
      {
        userId: viewerUser.id,
        categoryId: expenseCategory.id,
        type: 'EXPENSE',
        amount: 1200,
        description: 'Rent',
        date: new Date(now.getFullYear(), now.getMonth(), 5),
      },
      {
        userId: viewerUser.id,
        categoryId: expenseCategory.id,
        type: 'EXPENSE',
        amount: 300,
        description: 'Groceries',
        date: new Date(now.getFullYear(), now.getMonth(), 10),
      },
      {
        userId: viewerUser.id,
        categoryId: investmentCategory.id,
        type: 'TRANSFER',
        amount: 500,
        description: 'Investment transfer',
        date: new Date(now.getFullYear(), now.getMonth(), 15),
      },
    ],
  });

  console.log('Database seeded successfully!');
  console.log('\nDemo Users:');
  console.log('Admin:', adminUser.email);
  console.log('Analyst:', analystUser.email);
  console.log('Viewer:', viewerUser.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
