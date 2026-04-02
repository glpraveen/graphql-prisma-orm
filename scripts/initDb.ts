/**
 * Run with:  npm run db:init
 *
 * Verifies the Prisma client can connect to PostgreSQL and that
 * the `cars` table in the `my_test` schema exists. (used for testing and development)
 *
 * NOTE: Schema creation is managed by Prisma.
 *   - Development:  npm run db:push      (sync without migration history)
 *   - Production:   npm run db:migrate   (create & apply migration files)
 */
import dotenv from 'dotenv';
dotenv.config();

import prisma from '../src/lib/prisma';

(async () => {
  try {
    // Verify connectivity and that the table exists by running a count query.
    
    const count = await prisma.car.count();
    console.log(`Connected to database. Cars in table: ${count}`);
    console.log('Database is ready.');
  } catch (err) {
    console.error('Database check failed:', err);
    console.error(
      '\nIf the table does not exist yet, run one of:\n' +
      '  npm run db:push     (development — sync schema without migrations)\n' +
      '  npm run db:migrate  (create a migration and apply it)'
    );
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
})();
