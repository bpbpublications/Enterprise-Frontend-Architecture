import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { seedIfEmpty } from '@wgb/data-access';

/**
 * Identical to bff-customer's SeedService, by design - either BFF can be
 * started first (a case worker's shift might start before any customer
 * logs in, or vice versa), and both need the database ready either way.
 * `seedIfEmpty()` being idempotent is what makes running it from two
 * independent processes safe.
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
