import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class TransactionType {
  @Field(() => ID)
  id!: string;

  @Field()
  accountId!: string;

  @Field()
  merchantOrCounterparty!: string;

  @Field(() => Float)
  amountInMinorUnits!: number;

  @Field()
  type!: string;

  @Field()
  status!: string;

  @Field()
  postedAt!: Date;
}

/**
 * Chapter 7's "Transaction summary with GraphQL, WGB case study": one
 * query returns aggregated totals *and* the recent transactions that make
 * them up, in a single round trip - the exact problem GraphQL solves
 * better than REST here, where fetching the same view would otherwise be
 * two separate calls (an aggregate endpoint plus a list endpoint).
 */
@ObjectType()
export class TransactionSummaryType {
  @Field()
  accountId!: string;

  @Field(() => Float)
  totalCreditsInMinorUnits!: number;

  @Field(() => Float)
  totalDebitsInMinorUnits!: number;

  @Field(() => Float)
  netChangeInMinorUnits!: number;

  @Field(() => [TransactionType])
  recentTransactions!: TransactionType[];
}
