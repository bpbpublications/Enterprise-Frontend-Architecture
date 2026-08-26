import { Args, Query, Resolver } from '@nestjs/graphql';
import { OffersService } from './offers.service';
import { OfferType } from './offer.model';

/**
 * Offers as GraphQL, not REST - the frontend view (Chapter 6's Offers nav
 * item) wants a flat, small list per customer with no nested resources, so
 * there is no real over/under-fetching problem here either way. Exposed
 * via GraphQL anyway, alongside `transactionSummary`, so both apps -
 * customer-portal's Apollo Client and this resolver - exercise the same
 * GraphQL request/response path documented in Chapter 7's "Apollo client,
 * React/urql/Relay" section.
 */
@Resolver(() => OfferType)
export class OffersResolver {
  constructor(private readonly offersService: OffersService) {}

  @Query(() => [OfferType])
  offers(@Args('customerId') customerId: string): Promise<OfferType[]> {
    return this.offersService.findByCustomerId(customerId);
  }
}
