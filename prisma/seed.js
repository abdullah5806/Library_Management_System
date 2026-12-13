const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Library Management MySQL database...');

  const cleanCode = await prisma.book.upsert({
    where: { isbn: '978-0132350884' },
    update: {},
    create: {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '978-0132350884',
      genre: 'Software Engineering',
      publishedYear: 2008,
      totalCopies: 5,
      availableCopies: 4,
    },
  });

  const pragmatic = await prisma.book.upsert({
    where: { isbn: '978-0135957059' },
    update: {},
    create: {
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt & David Thomas',
      isbn: '978-0135957059',
      genre: 'Software Engineering',
      publishedYear: 2019,
      totalCopies: 3,
      availableCopies: 2,
    },
  });

  await prisma.book.upsert({
    where: { isbn: '978-0735211292' },
    update: {},
    create: {
      title: 'Atomic Habits',
      author: 'James Clear',
      isbn: '978-0735211292',
      genre: 'Self-Help',
      publishedYear: 2018,
      totalCopies: 4,
      availableCopies: 4,
    },
  });

  const ayesha = await prisma.member.upsert({
    where: { email: 'ayesha.khan@example.com' },
    update: {},
    create: {
      name: 'Ayesha Khan',
      email: 'ayesha.khan@example.com',
      phone: '+92-300-1234567',
      membershipType: 'STANDARD',
      status: 'ACTIVE',
    },
  });

  const bilal = await prisma.member.upsert({
    where: { email: 'bilal.ahmed@example.com' },
    update: {},
    create: {
      name: 'Bilal Ahmed',
      email: 'bilal.ahmed@example.com',
      phone: '+92-321-7654321',
      membershipType: 'PREMIUM',
      status: 'ACTIVE',
    },
  });

  const existingBorrowings = await prisma.borrowingRecord.count();
  if (existingBorrowings === 0) {
    const due1 = new Date();
    due1.setDate(due1.getDate() + 14);

    const due2 = new Date();
    due2.setDate(due2.getDate() + 10);

    await prisma.borrowingRecord.createMany({
      data: [
        {
          bookId: cleanCode.id,
          memberId: ayesha.id,
          dueDate: due1,
          status: 'BORROWED',
        },
        {
          bookId: pragmatic.id,
          memberId: bilal.id,
          dueDate: due2,
          status: 'BORROWED',
        },
      ],
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
