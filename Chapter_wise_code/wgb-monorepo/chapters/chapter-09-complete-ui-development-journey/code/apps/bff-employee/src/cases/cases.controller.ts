import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { CasesService } from './cases.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

/**
 * Any of the three internal roles can view the case queue - it's a
 * shared work list, not restricted to one job function - unlike
 * bff-customer, which only ever grants the single `customer` role.
 */
@Controller('cases')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('teller', 'relationship-manager', 'ops-admin')
export class CasesController {
  constructor(private readonly casesService: CasesService) {}

  @Get()
  findOpen(@Query('status') _status?: string) {
    return this.casesService.findOpenAndPending();
  }

  @Get('search')
  search(@Query('q') term = '') {
    return this.casesService.search(term);
  }
}
