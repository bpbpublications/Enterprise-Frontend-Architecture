import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { seedIfEmpty } from '@wgb/data-access';

/**
 * Satisfies "seed on whichever happens first" - starting bff-customer
 * (or bff-employee, which has the identical service) triggers a seed
 * check automatically. There's also a manual `npm run db:seed` in
 * libs/data-access for anyone who wants to seed before starting either
 * API. Both call the exact same idempotent `seedIfEmpty()`.
 */
@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  async onModuleInit(): Promise<void> {
    const { seeded, customerCount } = await seedIfEmpty();
    if (seeded) {
      this.logger.log(`Database was empty - seeded ${customerCount} customers.`);
    } else {
      this.logger.log(`Database already has ${customerCount} customers - skipped seeding.`);
    }
  }
}
