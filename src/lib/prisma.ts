// A single PrismaClient instance is shared across the whole app.
// Creating multiple instances would exhaust the connection pool.

import { PrismaClient } from '@prisma/client';

// Singleton pattern: reuse one PrismaClient instance across the app.
const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

export default prisma;
