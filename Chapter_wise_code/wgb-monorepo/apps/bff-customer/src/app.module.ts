import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, type ApolloDriverConfig } from '@nestjs/apollo';
import { AccountsModule } from './accounts/accounts.module';
import { TransactionsModule } from './transactions/transactions.module';
import { OffersModule } from './offers/offers.module';
import { SeedModule } from './seed/seed.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    SeedModule,
    AuthModule,
    AccountsModule,
    TransactionsModule,
    OffersModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      // Code-first: the schema is generated from the @ObjectType/@Resolver
      // decorators in transactions/ and offers/, written once to disk so
      // it's reviewable in PRs rather than only existing at runtime.
      autoSchemaFile: join(process.cwd(), 'apps/bff-customer/src/schema.gql'),
      sortSchema: true,
      playground: true,
      // Exposes the raw Express `req` to resolvers/guards via
      // `context.req` - what JwtAuthGuard's GqlExecutionContext branch
      // reads the Authorization header from (see auth/jwt-auth.guard.ts).
      context: ({ req }: { req: unknown }) => ({ req }),
    }),
  ],
})
export class AppModule {}
