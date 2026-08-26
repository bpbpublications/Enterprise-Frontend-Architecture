import { PrismaClient } from '@prisma/client';

/**
 * A single, shared PrismaClient instance. Both apps/bff-customer and
 * apps/bff-employee import this same module - they're two Nest
 * applications, but one connection pool / one SQLite file, which is the
 * whole point of "two role-specific BFFs over one core banking dataset"
 * rather than two independent databases that could drift.
 *
 * Guarded against creating multiple clients under ts-node/tsx's module
 * caching quirks in dev - a common enough gotcha that it's worth handling
 * here once instead of in every consumer.
 */
declare global {
  // eslint-disable-next-line no-var
  var __wgbPrisma: PrismaClient | undefined;
}

export const prisma: PrismaClient = globalThis.__wgbPrisma ?? new PrismaClient();

if (process.env['NODE_ENV'] !== 'production') {
  globalThis.__wgbPrisma = prisma;
}
