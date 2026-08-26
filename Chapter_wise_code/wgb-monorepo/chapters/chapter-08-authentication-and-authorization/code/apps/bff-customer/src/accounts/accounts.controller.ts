import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

/**
 * Route shape (`customers/:customerId/accounts`) matches exactly what
 * apps/customer-portal/src/features/accounts/accounts.api.ts calls when
 * VITE_USE_MOCKS=false. Now guarded (Chapter 8): every request needs a
 * valid access token *and* the `customer` role.
 */
@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('customer')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Get('customers/:customerId/accounts')
  findByCustomer(@Param('customerId') customerId: string) {
    return this.accountsService.findByCustomerId(customerId);
  }
}
