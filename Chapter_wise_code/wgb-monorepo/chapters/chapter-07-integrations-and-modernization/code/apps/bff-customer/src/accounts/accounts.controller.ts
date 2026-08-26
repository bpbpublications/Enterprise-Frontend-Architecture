import { Controller, Get, Param } from '@nestjs/common';
import { AccountsService } from './accounts.service';

/**
 * Route shape (`customers/:customerId/accounts`) matches exactly what
 * apps/customer-portal/src/features/accounts/accounts.api.ts calls when
 * VITE_USE_MOCKS=false - the mock/real switch built in Chapter 3 needed
 * this contract to already be decided, and this is it.
 */
@Controller()
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get('customers/:customerId/accounts')
  findByCustomer(@Param('customerId') customerId: string) {
    return this.accountsService.findByCustomerId(customerId);
  }
}
