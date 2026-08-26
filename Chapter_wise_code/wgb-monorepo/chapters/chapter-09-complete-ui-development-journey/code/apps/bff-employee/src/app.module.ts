import { Module } from '@nestjs/common';
import { CasesModule } from './cases/cases.module';
import { SeedModule } from './seed/seed.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [SeedModule, AuthModule, CasesModule],
})
export class AppModule {}
