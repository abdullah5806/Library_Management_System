const app = require('./app');
const { port, nodeEnv, apiPrefix } = require('./config/env');
const { connectDB, disconnectDB } = require('./config/db');

let server;

const startServer = async () => {
  await connectDB();

  server = app.listen(port, () => {
    const baseUrl = `http://localhost:${port}${apiPrefix}`;

    console.log('====================================================');
    console.log(`Library Management API running in ${nodeEnv} mode`);
    console.log(`Database: MySQL (Prisma ORM)`);
    console.log(`Paste Base URL in Postman: ${baseUrl}`);
    console.log('====================================================');
    console.log('Available Postman Test Links (15 Routes):');
    console.log('');
    console.log('--- Books Routes ---');
    console.log(`GET    ${baseUrl}/books`);
    console.log(`GET    ${baseUrl}/books/1`);
    console.log(`POST   ${baseUrl}/books`);
    console.log(`PUT    ${baseUrl}/books/1`);
    console.log(`DELETE ${baseUrl}/books/1`);
    console.log('');
    console.log('--- Members Routes ---');
    console.log(`GET    ${baseUrl}/members`);
    console.log(`GET    ${baseUrl}/members/1`);
    console.log(`POST   ${baseUrl}/members`);
    console.log(`PUT    ${baseUrl}/members/1`);
    console.log(`DELETE ${baseUrl}/members/1`);
    console.log('');
    console.log('--- Borrowing Records Routes ---');
    console.log(`GET    ${baseUrl}/borrowings`);
    console.log(`GET    ${baseUrl}/borrowings/1`);
    console.log(`POST   ${baseUrl}/borrowings`);
    console.log(`PATCH  ${baseUrl}/borrowings/1/return`);
    console.log(`DELETE ${baseUrl}/borrowings/1`);
    console.log('====================================================');
  });
};

startServer();

process.on('SIGINT', async () => {
  await disconnectDB();
  if (server) server.close(() => process.exit(0));
});
