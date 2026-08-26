/**
 * Shared shape for WGB's sample data. These are also, deliberately, the
 * shapes the Chapter 7 Prisma schema is modeled after - the JSON fixtures
 * and the SQLite database describe the same entities.
 */

export type WgbRegion = 'us' | 'eu' | 'apac';

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  region: WgbRegion;
}

export type AccountType = 'checking' | 'savings' | 'credit-card';

export interface Account {
  id: string;
  customerId: string;
  nickname: string;
  type: AccountType;
  balanceInMinorUnits: number;
  currency: string;
  region: WgbRegion;
}

export type TransactionType = 'debit' | 'credit';
export type TransactionStatus = 'posted' | 'pending' | 'failed';

export interface Transaction {
  id: string;
  accountId: string;
  merchantOrCounterparty: string;
  amountInMinorUnits: number;
  type: TransactionType;
  status: TransactionStatus;
  postedAt: string;
}

export interface Offer {
  id: string;
  customerId: string;
  title: string;
  description: string;
  category: 'savings' | 'credit' | 'investment' | 'insurance';
  expiresAt: string;
}

export type EmployeeRole = 'teller' | 'relationship-manager' | 'ops-admin';

export interface Employee {
  id: string;
  displayName: string;
  role: EmployeeRole;
  branch: string;
}

export type CaseStatus = 'open' | 'pending' | 'resolved';

export interface CustomerCase {
  id: string;
  customerId: string;
  subject: string;
  status: CaseStatus;
  assignedEmployeeId: string;
  updatedAt: string;
}
