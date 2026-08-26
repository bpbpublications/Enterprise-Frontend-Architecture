import { Controller, Get, Query } from '@nestjs/common';
import { CasesService } from './cases.service';

/**
 * Matches apps/employee-dashboard/src/app/cases/cases.service.ts's two
 * HttpClient calls exactly: GET /cases?status=open,pending and
 * GET /cases/search?q=... - the `environment.useMocks` switch built in
 * Chapter 3 needed this contract decided in advance, same as bff-customer.
 */
@Controller('cases')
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
