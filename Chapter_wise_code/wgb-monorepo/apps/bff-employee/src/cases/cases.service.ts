import { Injectable } from '@nestjs/common';
import { prisma } from '@wgb/data-access';

@Injectable()
export class CasesService {
  findOpenAndPending() {
    return prisma.customerCase.findMany({
      where: { status: { in: ['open', 'pending'] } },
      orderBy: { updatedAt: 'desc' },
    });
  }

  search(term: string) {
    const normalized = term.trim();
    if (!normalized) return this.findOpenAndPending();

    return prisma.customerCase.findMany({
      where: {
        status: { in: ['open', 'pending'] },
        subject: { contains: normalized },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }
}
