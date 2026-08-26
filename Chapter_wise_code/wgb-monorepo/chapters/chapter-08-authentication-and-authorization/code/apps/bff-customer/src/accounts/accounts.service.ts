import { Injectable } from '@nestjs/common';
import { prisma } from '@wgb/data-access';

@Injectable()
export class AccountsService {
  findByCustomerId(customerId: string) {
    return prisma.account.findMany({ where: { customerId } });
  }
}
