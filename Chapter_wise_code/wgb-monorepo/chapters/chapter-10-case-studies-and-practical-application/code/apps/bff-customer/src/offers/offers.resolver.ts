import { UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { OffersService } from './offers.service';
import { OfferType } from './offer.model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Resolver(() => OfferType)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('customer')
export class OffersResolver {
  constructor(private readonly offersService: OffersService) {}

  @Query(() => [OfferType])
  offers(@Args('customerId') customerId: string): Promise<OfferType[]> {
    return this.offersService.findByCustomerId(customerId);
  }
}
