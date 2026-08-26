import {
  sampleAccounts,
  sampleCases,
  sampleCustomers,
  sampleEmployees,
  sampleOffers,
  sampleTransactions,
} from '@wgb/sample-data';
import { prisma } from './prisma-client';

/**
 * Imports the exact same fixtures Chapter 3 used for mock API responses
 * into the real SQLite database - one dataset, used two ways (see
 * @wgb/sample-data's own header comment). Idempotent: if customers already
 * exist, it does nothing, so it's safe to call on every app boot rather
 * than requiring a separate manual step someone has to remember.
 *
 * This satisfies both halves of "seed on whichever happens first": run it
 * explicitly with `npm run db:seed`, or just start either BFF - both call
 * `seedIfEmpty()` from their bootstrap (see apps/bff-customer/src/seed/seed.service.ts).
 */
export async function seedIfEmpty(): Promise<{ seeded: boolean; customerCount: number }> {
  const existingCount = await prisma.customer.count();
  if (existingCount > 0) {
    return { seeded: false, customerCount: existingCount };
  }

  await prisma.$transaction([
    prisma.customer.createMany({ data: sampleCustomers }),
    prisma.employee.createMany({ data: sampleEmployees }),
  ]);

  await prisma.$transaction([
    prisma.account.createMany({ data: sampleAccounts }),
    prisma.offer.createMany({
      data: sampleOffers.map((offer) => ({ ...offer, expiresAt: new Date(offer.expiresAt) })),
    }),
  ]);

  await prisma.$transaction([
    prisma.transaction.createMany({
      data: sampleTransactions.map((txn) => ({ ...txn, postedAt: new Date(txn.postedAt) })),
    }),
    prisma.customerCase.createMany({
      data: sampleCases.map((c) => ({ ...c, updatedAt: new Date(c.updatedAt) })),
    }),
  ]);

  const customerCount = await prisma.customer.count();
  return { seeded: true, customerCount };
}

/**
 * CLI entry point - `npm run db:seed` inside libs/data-access. Guarded so
 * importing `seedIfEmpty` elsewhere (e.g. from a Nest service) never
 * triggers this block.
 */
const isDirectRun = process.argv[1]?.endsWith('seed.ts') || process.argv[1]?.endsWith('seed.js');
if (isDirectRun) {
  seedIfEmpty()
    .then(({ seeded, customerCount }) => {
      console.info(
        seeded
          ? `Seeded WGB database with ${customerCount} customers.`
          : `Database already has ${customerCount} customers - skipped seeding.`,
      );
      return prisma.$disconnect();
    })
    .catch(async (error) => {
      console.error('Seeding failed:', error);
      await prisma.$disconnect();
      process.exitCode = 1;
    });
}
