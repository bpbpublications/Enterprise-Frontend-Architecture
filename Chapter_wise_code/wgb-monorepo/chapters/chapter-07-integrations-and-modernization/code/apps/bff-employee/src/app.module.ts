import { Module } from '@nestjs/common';
import { CasesModule } from './cases/cases.module';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [SeedModule, CasesModule],
})
export class AppModule {}
