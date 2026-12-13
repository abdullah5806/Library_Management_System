const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log('MySQL connected via Prisma ORM');
  } catch (error) {
    console.error('MySQL connection error:', error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await prisma.$disconnect();
};

module.exports = {
  prisma,
  connectDB,
  disconnectDB,
};
