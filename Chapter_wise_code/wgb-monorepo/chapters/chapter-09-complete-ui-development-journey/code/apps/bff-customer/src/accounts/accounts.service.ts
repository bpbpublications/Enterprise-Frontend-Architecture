import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '@wgb/data-access';

@Injectable()
export class AccountsService {
  findByCustomerId(customerId: string) {
    return prisma.account.findMany({ where: { customerId } });
  }

  /**
   * Chapter 9's capstone feature: the smallest possible real write path,
   * used to walk the whole lifecycle (requirements → design → dev → test →
   * deploy → monitor) end to end rather than adding another read-only view.
   * Ownership is checked, not assumed - `customerId` must match the
   * account being renamed, so one customer can never rename another's
   * account by guessing an id.
   */
  async renameAccount(customerId: string, accountId: string, nickname: string) {
    const account = await prisma.account.findUnique({ where: { id: accountId } });
    if (!account || account.customerId !== customerId) {
      throw new NotFoundException('Account not found for this customer.');
    }

    return prisma.account.update({ where: { id: accountId }, data: { nickname } });
  }
}
