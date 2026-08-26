import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class OfferType {
  @Field(() => ID)
  id!: string;

  @Field()
  customerId!: string;

  @Field()
  title!: string;

  @Field()
  description!: string;

  @Field()
  category!: string;

  @Field()
  expiresAt!: Date;
}
