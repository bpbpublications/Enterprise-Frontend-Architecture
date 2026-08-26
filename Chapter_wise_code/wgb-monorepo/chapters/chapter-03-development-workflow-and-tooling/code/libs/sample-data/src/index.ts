export * from './types';

import customersJson from './data/customers.json';
import accountsJson from './data/accounts.json';
import transactionsJson from './data/transactions.json';
import offersJson from './data/offers.json';
import employeesJson from './data/employees.json';
import casesJson from './data/cases.json';
import type {
  Account,
  Customer,
  CustomerCase,
  Employee,
  Offer,
  Transaction,
} from './types';

// Cast once, here, rather than at every call site - the JSON files are the
// source of truth and this module is the only place that trusts their shape.
export const sampleCustomers = customersJson as Customer[];
export const sampleAccounts = accountsJson as Account[];
export const sampleTransactions = transactionsJson as Transaction[];
export const sampleOffers = offersJson as Offer[];
export const sampleEmployees = employeesJson as Employee[];
export const sampleCases = casesJson as CustomerCase[];

export function getAccountsForCustomer(customerId: string): Account[] {
  return sampleAccounts.filter((account) => account.customerId === customerId);
}

export function getTransactionsForAccount(accountId: string): Transaction[] {
  return sampleTransactions
    .filter((txn) => txn.accountId === accountId)
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
}

export function getOffersForCustomer(customerId: string): Offer[] {
  return sampleOffers.filter((offer) => offer.customerId === customerId);
}
