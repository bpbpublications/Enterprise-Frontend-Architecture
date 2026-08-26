import { Injectable } from '@nestjs/common';
import { prisma } from '@wgb/data-access';

@Injectable()
export class OffersService {
  findByCustomerId(customerId: string) {
    return prisma.offer.findMany({ where: { customerId } });
  }
}
